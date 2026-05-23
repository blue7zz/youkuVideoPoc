"use client"

import dynamic from "next/dynamic"
import { useMemo } from "react"
import { PlayerSkeleton } from "@/features/player/components/player-skeleton"
import { usePlayerProgress } from "@/features/player/hooks/use-player-progress"
import type { Episode } from "@/features/watch/types"
import type { DanmakuItem } from "@/mocks/watch"

const VideoPlayer = dynamic(
  () =>
    import("@/features/player/components/video-player").then((mod) => ({
      default: mod.VideoPlayer,
    })),
  {
    ssr: false,
    loading: () => <PlayerSkeleton className="h-full w-full rounded-none" />,
  },
)

type WatchContentProps = {
  episode: Episode
  episodes: Episode[]
  poster?: string
  danmakuPool?: DanmakuItem[]
}

export function WatchContent({
  episode,
  episodes,
  poster,
  danmakuPool,
}: WatchContentProps) {
  const { report } = usePlayerProgress()

  const danmakuItems = useMemo(
    () => danmakuPool?.map(({ text, time, color }) => ({ text, time, color })),
    [danmakuPool],
  )

  return (
    <VideoPlayer
      episode={episode}
      poster={poster}
      danmakuPool={danmakuItems}
      autoPlay
      onProgress={report}
      onEnded={() => {
        const currentIndex = episodes.findIndex((ep) => ep.id === episode.id)
        if (currentIndex >= 0 && currentIndex < episodes.length - 1) {
          const next = episodes[currentIndex + 1]
          window.location.href = `/watch/${next.id}`
        }
      }}
    />
  )
}
