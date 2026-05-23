"use client"

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react"
import { cn } from "@/lib/utils/cn"
import { usePlayerStore } from "@/features/player/stores/player-store"
import type { ShortDramaItem } from "@/features/short-drama/types"

export type VerticalVideoPlayerHandle = {
  play: () => void
  pause: () => void
  togglePlay: () => void
  seek: (seconds: number) => void
  toggleMute: () => void
  toggleFullscreen: () => void
  getVideoElement: () => HTMLVideoElement | null
}

type VerticalVideoPlayerProps = {
  item: ShortDramaItem
  isActive?: boolean
  autoPlay?: boolean
  preload?: "none" | "metadata" | "auto"
  className?: string
  onTimeUpdate?: (current: number, duration: number) => void
  onPlayStateChange?: (playing: boolean) => void
}

export const VerticalVideoPlayer = forwardRef<
  VerticalVideoPlayerHandle,
  VerticalVideoPlayerProps
>(function VerticalVideoPlayer(
  {
    item,
    isActive = true,
    autoPlay = true,
    preload = "metadata",
    className,
    onTimeUpdate,
    onPlayStateChange,
  },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const isMuted = usePlayerStore((s) => s.isMuted)
  const volume = usePlayerStore((s) => s.volume)
  const toggleMuteStore = usePlayerStore((s) => s.toggleMute)

  useImperativeHandle(ref, () => ({
    play: () => void videoRef.current?.play(),
    pause: () => videoRef.current?.pause(),
    togglePlay: () => {
      const v = videoRef.current
      if (!v) return
      if (v.paused) void v.play()
      else v.pause()
    },
    seek: (seconds: number) => {
      const v = videoRef.current
      if (v) v.currentTime = seconds
    },
    toggleMute: () => toggleMuteStore(),
    toggleFullscreen: () => {
      const el = videoRef.current?.parentElement
      if (!el) return
      if (document.fullscreenElement) void document.exitFullscreen()
      else void el.requestFullscreen()
    },
    getVideoElement: () => videoRef.current,
  }))

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = isMuted
    v.volume = volume
  }, [isMuted, volume])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.load()
  }, [item.id, item.videoUrl])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    if (!isActive) {
      v.pause()
      setIsPlaying(false)
      onPlayStateChange?.(false)
      return
    }

    if (autoPlay) {
      void v.play().catch(() => {
        /* autoplay blocked */
      })
    }
  }, [isActive, autoPlay, item.id, onPlayStateChange])

  return (
    <div
      className={cn("relative overflow-hidden bg-black", className)}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={item.playType === "mp4" ? item.videoUrl : undefined}
        poster={item.posterUrl}
        playsInline
        preload={preload}
        onPlay={() => {
          setIsPlaying(true)
          onPlayStateChange?.(true)
        }}
        onPause={() => {
          setIsPlaying(false)
          onPlayStateChange?.(false)
        }}
        onTimeUpdate={(e) => {
          if (!isActive) return
          const v = e.currentTarget
          onTimeUpdate?.(v.currentTime, v.duration || 0)
        }}
        onClick={() => {
          if (!isActive) return
          const v = videoRef.current
          if (!v) return
          if (v.paused) void v.play()
          else v.pause()
        }}
      />
      <div className="pointer-events-none absolute right-3 top-3 rounded bg-black/30 px-2 py-0.5 text-xs font-medium text-white/90">
        优酷
      </div>
      {isActive && !isPlaying ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/40">
            <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
          </div>
        </div>
      ) : null}
    </div>
  )
})
