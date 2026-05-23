"use client"

import {
  Maximize,
  Pause,
  PictureInPicture2,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

type ShortDramaControlBarProps = {
  isPlaying: boolean
  currentTime: number
  duration: number
  isMuted: boolean
  onTogglePlay: () => void
  onSeek: (seconds: number) => void
  onToggleMute: () => void
  onToggleFullscreen: () => void
  className?: string
}

export function ShortDramaControlBar({
  isPlaying,
  currentTime,
  duration,
  isMuted,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onToggleFullscreen,
  className,
}: ShortDramaControlBarProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div
      className={cn(
        "pointer-events-auto absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 pb-4 pt-8",
        className,
      )}
    >
      <div className="relative mb-3 h-px w-full bg-white/20">
        <div
          className="absolute left-0 top-0 h-px bg-white"
          style={{ width: `${progress}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="absolute inset-0 h-3 w-full cursor-pointer opacity-0"
          aria-label="播放进度"
        />
      </div>

      <div className="flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onTogglePlay}
            className="text-white hover:text-white/80"
            aria-label={isPlaying ? "暂停" : "播放"}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current" />
            )}
          </button>
          <span className="text-sm tabular-nums text-white/90">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm text-white/90">
          <button type="button" className="hover:text-white">
            倍速
          </button>
          <button type="button" className="hover:text-white">
            智能
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            className="hover:text-white"
            aria-label={isMuted ? "取消静音" : "静音"}
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
          <button type="button" className="hover:text-white" aria-label="画中画">
            <PictureInPicture2 className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hover:text-white"
            aria-label="全屏"
          >
            <Maximize className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
