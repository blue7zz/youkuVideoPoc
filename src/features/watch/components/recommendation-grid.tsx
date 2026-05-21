"use client"

import type { VideoCardItem } from "@/features/home/types"
import { VideoCard } from "@/components/common/video-card"

type RecommendationGridProps = {
  items: VideoCardItem[]
}

export function RecommendationGrid({ items }: RecommendationGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {items.map((item) => (
        <VideoCard key={item.id} item={item} variant="poster" />
      ))}
    </div>
  )
}
