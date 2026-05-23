import { getWatchPageData } from "@/features/watch/api/get-watch-page-data"
import {
  mockDanmakuPool,
  mockWatchActors,
  mockWatchDetail,
  mockEpisodes,
  mockDiscussions,
  mockRecommendations,
} from "@/mocks/watch"
import { WatchContent } from "./watch-content"
import { WatchSidePanel } from "@/features/watch/components/watch-side-panel"
import { WatchPageBelowFoldLazy } from "@/features/watch/components/watch-page-below-fold-lazy"
import { getMediaOrigin } from "@/lib/utils/media-origin"

export default async function WatchPage({
  params,
}: {
  params: Promise<{ episodeId: string }>
}) {
  const { episodeId } = await params
  const data = await getWatchPageData(episodeId)
  const videoOrigin = getMediaOrigin(data.currentEpisode.playUrl)

  return (
    <>
      {data.video.coverUrl ? (
        <link
          rel="preload"
          as="image"
          href={data.video.coverUrl}
          fetchPriority="high"
        />
      ) : null}
      {videoOrigin ? (
        <link rel="preconnect" href={videoOrigin} crossOrigin="anonymous" />
      ) : null}
      <div className="mx-auto flex max-w-[1920px] gap-6 px-4 py-6">
        <div className="flex min-w-0 flex-1 flex-col">
          <WatchContent
            episode={data.currentEpisode}
            episodes={data.episodes}
            poster={data.video.coverUrl}
            danmakuPool={mockDanmakuPool}
          />

          <WatchPageBelowFoldLazy
            actors={mockWatchActors}
            recommendations={mockRecommendations}
          />
        </div>

        <aside className="hidden max-h-[calc(100vh-4rem)] w-[360px] shrink-0 overflow-y-auto pr-2 lg:block">
          <WatchSidePanel
            detail={mockWatchDetail}
            episodes={mockEpisodes}
            discussions={mockDiscussions}
          />
        </aside>
      </div>
    </>
  )
}
