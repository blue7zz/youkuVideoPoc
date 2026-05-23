"use client"

import dynamic from "next/dynamic"
import { createContext, useContext, useMemo } from "react"
import { PlayerLoadingOverlay } from "@/features/player/components/player-loading-overlay"
import { usePlayerProgress } from "@/features/player/hooks/use-player-progress"
import type { Episode } from "@/features/watch/types"
import type { DanmakuItem } from "@/mocks/watch"

const WatchPosterContext = createContext<string | undefined>(undefined)

function WatchPlayerChunkLoading() {
  const poster = useContext(WatchPosterContext)
  return (
    <PlayerLoadingOverlay
      variant="overlay"
      poster={poster}
      message="正在加载播放器…"
      className="rounded-none"
    />
  )
}

const VideoPlayerLazy = dynamic(
  () =>
    import("@/features/player/components/video-player").then((mod) => ({
      default: mod.VideoPlayer,
    })),
  {
    ssr: false,
    loading: () => <WatchPlayerChunkLoading />,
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
    <WatchPosterContext.Provider value={poster}>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black shadow-2xl">
        <VideoPlayerLazy
          episode={episode}
          poster={poster}
          danmakuPool={danmakuItems}
          autoPlay
          className="h-full w-full rounded-none"
          onProgress={report}
          onEnded={() => {
            const currentIndex = episodes.findIndex((ep) => ep.id === episode.id)
            if (currentIndex >= 0 && currentIndex < episodes.length - 1) {
              const next = episodes[currentIndex + 1]
              window.location.href = `/watch/${next.id}`
            }
          }}
        />
      </div>
    </WatchPosterContext.Provider>
  )
}
