"use client"

import { useCallback, useRef, useState } from "react"
import {
  SHORT_DRAMA_STAGE_PADDING_CLASS,
  SITE_PAGE_BG_CLASS,
} from "@/components/layout/layout-constants"
import { usePlayerStore } from "@/features/player/stores/player-store"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaItem } from "@/features/short-drama/types"
import { ShortDramaActionRail } from "@/features/short-drama/components/short-drama-action-rail"
import { ShortDramaControlBar } from "@/features/short-drama/components/short-drama-control-bar"
import { ShortDramaInfoCard } from "@/features/short-drama/components/short-drama-info-card"
import {
  VerticalVideoPlayer,
  type VerticalVideoPlayerHandle,
} from "@/features/short-drama/components/vertical-video-player"

type ShortDramaStageProps = {
  item: ShortDramaItem
  onPrev: () => void
  onNext: () => void
}

export function ShortDramaStage({ item, onPrev, onNext }: ShortDramaStageProps) {
  const playerRef = useRef<VerticalVideoPlayerHandle>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const isMuted = usePlayerStore((s) => s.isMuted)
  const toggleMute = usePlayerStore((s) => s.toggleMute)

  const handleTimeUpdate = useCallback((current: number, dur: number) => {
    setCurrentTime(current)
    if (dur > 0) setDuration(dur)
  }, [])

  return (
    <div
      className={cn(
        "relative flex min-h-0 flex-1 w-full overflow-hidden",
        SHORT_DRAMA_STAGE_PADDING_CLASS,
        SITE_PAGE_BG_CLASS,
      )}
    >
      <div
        className={cn(
          "relative h-full w-full min-h-0 min-w-0",
          "overflow-hidden rounded-lg",
        )}
      >
        <VerticalVideoPlayer
          ref={playerRef}
          item={item}
          autoPlay
          className="absolute inset-0 h-full w-full"
          onTimeUpdate={handleTimeUpdate}
          onPlayStateChange={setIsPlaying}
        />
        <ShortDramaInfoCard item={item} />
        <ShortDramaActionRail item={item} onPrev={onPrev} onNext={onNext} />
        <ShortDramaControlBar
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          isMuted={isMuted}
          onTogglePlay={() => playerRef.current?.togglePlay()}
          onSeek={(s) => playerRef.current?.seek(s)}
          onToggleMute={() => {
            toggleMute()
            playerRef.current?.toggleMute()
          }}
          onToggleFullscreen={() => playerRef.current?.toggleFullscreen()}
        />
      </div>
    </div>
  )
}
