import { PlayerSkeleton } from "@/features/player/components/player-skeleton"
import { WatchBelowFoldSkeleton } from "@/features/watch/components/watch-below-fold-skeleton"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * 播放页路由级加载态：导航进入 /watch/[episodeId] 时立即展示，
 * 避免播放器区域与下方推荐网格长时间空白。
 */
export default function WatchPageLoading() {
  return (
    <div className="mx-auto flex max-w-[1920px] gap-6 px-4 py-6">
      <div className="flex min-w-0 flex-1 flex-col">
        <PlayerSkeleton message="加载播放页…" />
        <WatchBelowFoldSkeleton />
      </div>

      <aside className="hidden w-[360px] shrink-0 flex-col gap-4 lg:flex">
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
