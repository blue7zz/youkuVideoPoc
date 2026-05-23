import { FilterVideoCard } from "@/features/filter/components/filter-video-card"
import type { FilterVideoItem } from "@/features/filter/types"

type FilterVideoGridProps = {
  items: FilterVideoItem[]
}

export function FilterVideoGrid({ items }: FilterVideoGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
      {items.map((item) => (
        <FilterVideoCard key={item.id} item={item} />
      ))}
    </div>
  )
}
