"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import type DPlayer from "dplayer"
import "@/features/player/dplayer-overrides.css"
import { cn } from "@/lib/utils/cn"
import { usePlayerStore } from "@/features/player/stores/player-store"
import { PlayerError } from "@/features/player/components/player-error"
import type { Episode } from "@/features/watch/types"

type VideoPlayerProps = {
  episode: Episode
  poster?: string
  onProgress?: (seconds: number, duration: number) => void
  onEnded?: () => void
  /** 预置弹幕数据：{ text, time, color } */
  danmakuPool?: { text: string; time: number; color?: string }[]
  autoPlay?: boolean
  className?: string
}

/** 弹幕数据项（扩展类型，含运行时顺序） */
type TimedDanmaku = { text: string; time: number; color: string; type: string }

type PlayerLoadState = "loading" | "ready" | "error"

export function VideoPlayer({
  episode,
  poster,
  onProgress,
  onEnded,
  danmakuPool,
  autoPlay = false,
  className,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const dpRef = useRef<DPlayer | null>(null)
  const [loadState, setLoadState] = useState<PlayerLoadState>("loading")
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

  useEffect(() => {
    onProgressRef.current = onProgress
    onEndedRef.current = onEnded
    danmakuPoolRef.current = danmakuPool
    danmakuEnabledRef.current = danmakuEnabled
  })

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
    setLoadState("loading")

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

    void (async () => {
      try {
        const { default: DPlayerCtor } = await import("dplayer")
        if (cancelled || !containerRef.current) return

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

        const markReady = () => {
          if (!cancelled) setLoadState("ready")
        }
        const markError = () => {
          if (!cancelled) setLoadState("error")
        }

        dp.video.addEventListener("canplay", markReady)
        dp.video.addEventListener("loadeddata", markReady)
        dp.video.addEventListener("error", markError)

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
      } catch {
        if (!cancelled) setLoadState("error")
      }
    })()

    return () => {
      cancelled = true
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

  if (loadState === "error") {
    return (
      <PlayerError
        onRetry={() => {
          setLoadState("loading")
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
      {loadState === "loading" && (
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          aria-hidden
        >
          {poster ? (
            <Image
              src={poster}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-black/50 animate-pulse" />
        </div>
      )}

      {/* DPlayer 容器保持可见且占满 16:9，避免控制栏在 opacity:0 或高度为 0 时错位 */}
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
