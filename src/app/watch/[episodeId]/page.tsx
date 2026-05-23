import { getWatchPageData } from "@/features/watch/api/get-watch-page-data"
import { mockDanmakuPool, mockWatchActors, mockWatchDetail, mockEpisodes, mockDiscussions, mockRecommendations } from "@/mocks/watch"
import { WatchContent } from "./watch-content"
import { ActorFilterBar } from "@/features/watch/components/actor-filter-bar"
import { RecommendationGrid } from "@/features/watch/components/recommendation-grid"
import { WatchSidePanel } from "@/features/watch/components/watch-side-panel"

export default async function WatchPage({
  params,
}: {
  params: Promise<{ episodeId: string }>
}) {
  const { episodeId } = await params
  const data = await getWatchPageData(episodeId)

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
    <div className="flex max-w-[1920px] mx-auto px-4 py-6 gap-6">
      {/* ======== 左侧：播放器 + 筛选栏 + 推荐网格 ======== */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="shadow-2xl">
          <WatchContent
            episode={data.currentEpisode}
            episodes={data.episodes}
            poster={data.video.coverUrl}
            danmakuPool={mockDanmakuPool}
          />
        </div>

        <section className="mt-6 flex-1">
          <ActorFilterBar actors={mockWatchActors} />
          <div className="mt-2">
            <RecommendationGrid items={mockRecommendations} />
          </div>
        </section>
      </div>

      {/* ======== 右侧面板：剧集信息 / 选集 / 讨论 ======== */}
      <aside className="hidden lg:block w-[360px] shrink-0 overflow-y-auto max-h-[calc(100vh-4rem)] pr-2">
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
