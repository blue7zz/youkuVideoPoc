"use client"

import { useEffect, useRef, useState } from "react"
import type DPlayer from "dplayer"
import "@/features/player/dplayer-overrides.css"
import { cn } from "@/lib/utils/cn"
import { usePlayerStore } from "@/features/player/stores/player-store"
import { PlayerError } from "@/features/player/components/player-error"
import { PlayerLoadingOverlay } from "@/features/player/components/player-loading-overlay"
import type { Episode } from "@/features/watch/types"

export type PlayerPhase =
  | "importing"
  | "initializing"
  | "buffering"
  | "ready"
  | "error"

const PHASE_MESSAGE: Record<
  Exclude<PlayerPhase, "ready" | "error">,
  string
> = {
  importing: "正在加载播放器…",
  initializing: "正在初始化播放器…",
  buffering: "正在缓冲视频…",
}

type VideoPlayerProps = {
  episode: Episode
  poster?: string
  onProgress?: (seconds: number, duration: number) => void
  onEnded?: () => void
  danmakuPool?: { text: string; time: number; color?: string }[]
  autoPlay?: boolean
  className?: string
  onLoadPhaseChange?: (phase: PlayerPhase) => void
}

type TimedDanmaku = { text: string; time: number; color: string; type: string }

export function VideoPlayer({
  episode,
  poster,
  onProgress,
  onEnded,
  danmakuPool,
  autoPlay = false,
  className,
  onLoadPhaseChange,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const dpRef = useRef<DPlayer | null>(null)
  const [phase, setPhase] = useState<PlayerPhase>("importing")
  const [retryKey, setRetryKey] = useState(0)

  const isMuted = usePlayerStore((s) => s.isMuted)
  const volume = usePlayerStore((s) => s.volume)
  const danmakuEnabled = usePlayerStore((s) => s.danmakuEnabled)

  const poolRef = useRef<TimedDanmaku[]>([])
  const cursorRef = useRef(0)
  const onProgressRef = useRef(onProgress)
  const onEndedRef = useRef(onEnded)
  const danmakuPoolRef = useRef(danmakuPool)
  const danmakuEnabledRef = useRef(danmakuEnabled)
  const onLoadPhaseChangeRef = useRef(onLoadPhaseChange)

  useEffect(() => {
    onProgressRef.current = onProgress
    onEndedRef.current = onEnded
    danmakuPoolRef.current = danmakuPool
    danmakuEnabledRef.current = danmakuEnabled
    onLoadPhaseChangeRef.current = onLoadPhaseChange
  })

  useEffect(() => {
    onLoadPhaseChangeRef.current?.(phase)
  }, [phase])

  useEffect(() => {
    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "video"
    link.href = episode.playUrl
    document.head.appendChild(link)
    return () => {
      document.head.removeChild(link)
    }
  }, [episode.playUrl])

  useEffect(() => {
    if (!containerRef.current) return

    let cancelled = false
    const setPlayerPhase = (next: PlayerPhase) => {
      if (!cancelled) setPhase(next)
    }

    setPlayerPhase("importing")

    if (dpRef.current) {
      dpRef.current.destroy()
      dpRef.current = null
    }

    poolRef.current = (danmakuPoolRef.current ?? [])
      .map((item) => ({
        text: item.text,
        time: item.time,
        color: item.color ?? "#fff",
        type: "right" as const,
      }))
      .sort((a, b) => a.time - b.time)
    cursorRef.current = 0

    let removeVideoListeners: (() => void) | undefined

    void (async () => {
      try {
        const { default: DPlayerCtor } = await import("dplayer")
        if (cancelled || !containerRef.current) return

        setPlayerPhase("initializing")

        const dp = new DPlayerCtor({
          container: containerRef.current,
          autoplay: autoPlay,
          video: {
            url: episode.playUrl,
            type: episode.playType === "hls" ? "hls" : "normal",
            pic: poster,
          },
          danmaku: { id: episode.id, api: "/api/danmaku" },
          contextmenu: [],
        })

        if (cancelled) {
          dp.destroy()
          return
        }

        dpRef.current = dp
        setPlayerPhase("buffering")

        const markReady = () => {
          if (!cancelled) setPlayerPhase("ready")
        }
        const markError = () => {
          if (!cancelled) setPlayerPhase("error")
        }

        const onWaiting = () => {
          if (cancelled || !autoPlay) return
          if (dp.video.currentTime > 0.5) return
          setPlayerPhase("buffering")
        }

        const onPlaying = () => {
          if (cancelled) return
          if (dp.video.readyState >= 2) markReady()
        }

        dp.video.addEventListener("canplay", markReady)
        dp.video.addEventListener("loadeddata", markReady)
        dp.video.addEventListener("error", markError)
        dp.video.addEventListener("waiting", onWaiting)
        dp.video.addEventListener("playing", onPlaying)

        if (dp.video.readyState >= 2) {
          markReady()
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(dp as any).on("timeupdate", () => {
          onProgressRef.current?.(dp.video.currentTime, dp.video.duration)

          if (!danmakuEnabledRef.current) return
          const pool = poolRef.current
          let cursor = cursorRef.current
          const now = dp.video.currentTime

          while (cursor < pool.length && pool[cursor].time <= now) {
            const item = pool[cursor]
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ;(dp.danmaku.draw as any)({
              text: item.text,
              color: item.color,
              type: item.type,
            })
            cursor++
          }
          cursorRef.current = cursor
        })

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(dp as any).on("ended", () => onEndedRef.current?.())

        removeVideoListeners = () => {
          dp.video.removeEventListener("canplay", markReady)
          dp.video.removeEventListener("loadeddata", markReady)
          dp.video.removeEventListener("error", markError)
          dp.video.removeEventListener("waiting", onWaiting)
          dp.video.removeEventListener("playing", onPlaying)
        }
      } catch {
        if (!cancelled) setPlayerPhase("error")
      }
    })()

    return () => {
      cancelled = true
      removeVideoListeners?.()
      if (dpRef.current) {
        dpRef.current.destroy()
        dpRef.current = null
      }
    }
  }, [episode.id, episode.playUrl, episode.playType, poster, autoPlay, retryKey])

  useEffect(() => {
    const dp = dpRef.current
    if (!dp) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(dp as any).volume(isMuted ? 0 : volume)
  }, [isMuted, volume])

  useEffect(() => {
    const dp = dpRef.current
    if (!dp || !dp.danmaku) return
    dp.danmaku.opacity(danmakuEnabled ? 1 : 0)
  }, [danmakuEnabled])

  if (phase === "error") {
    return (
      <PlayerError
        onRetry={() => {
          setPhase("importing")
          setRetryKey((k) => k + 1)
        }}
      />
    )
  }

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-lg bg-black",
        className,
      )}
    >
      {phase !== "ready" ? (
        <PlayerLoadingOverlay
          variant="overlay"
          poster={poster}
          message={PHASE_MESSAGE[phase]}
        />
      ) : null}

      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
