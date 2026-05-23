import { LoadingCard } from "@/components/common/loading-card"
import { Skeleton } from "@/components/ui/skeleton"

export function WatchBelowFoldSkeleton() {
  return (
    <section className="mt-6 flex-1 space-y-4">
      <div className="flex items-center gap-4 overflow-hidden">
        <Skeleton className="h-9 w-24 shrink-0 rounded-full" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-28 shrink-0 rounded-full" />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <LoadingCard key={i} />
        ))}
      </div>
    </section>
  )
}
