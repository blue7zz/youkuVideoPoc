import { PlayerSkeleton } from "@/features/player/components/player-skeleton"
import { LoadingCard } from "@/components/common/loading-card"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * 播放页路由级加载态：导航进入 /watch/[episodeId] 时立即展示，
 * 避免播放器区域与下方推荐网格长时间空白。
 */
export default function WatchPageLoading() {
  return (
    <div className="flex max-w-[1920px] mx-auto px-4 py-6 gap-6">
      <div className="flex-1 flex flex-col min-w-0">
        <PlayerSkeleton />

        <section className="mt-6 flex-1 space-y-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <Skeleton className="h-9 w-24 shrink-0 rounded-full" />
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-28 shrink-0 rounded-full" />
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        </section>
      </div>

      <aside className="hidden lg:flex w-[360px] shrink-0 flex-col gap-4">
        <Skeleton className="h-10 w-full rounded-lg" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-24 w-full rounded-lg" />
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded" />
          ))}
        </div>
      </aside>
    </div>
  )
}
