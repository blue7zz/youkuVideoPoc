import { Skeleton } from "@/components/ui/skeleton"

export default function FilterPageLoading() {
  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col bg-[#16161a] px-[46px] text-white">
      <div className="flex h-14 shrink-0 items-center gap-4">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="mx-auto h-5 w-64 max-w-[60%]" />
      </div>
      <div className="flex-1 space-y-4 pt-6">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-16 rounded" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-[3/4] w-full rounded-lg" />
              <Skeleton className="h-5 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
