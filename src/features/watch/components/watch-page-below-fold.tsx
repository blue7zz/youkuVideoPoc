"use client"

import type { VideoCardItem } from "@/features/home/types"
import type { WatchActor } from "@/features/watch/types"
import { ActorFilterBar } from "@/features/watch/components/actor-filter-bar"
import { RecommendationGrid } from "@/features/watch/components/recommendation-grid"

type WatchPageBelowFoldProps = {
  actors: WatchActor[]
  recommendations: VideoCardItem[]
}

export function WatchPageBelowFold({
  actors,
  recommendations,
}: WatchPageBelowFoldProps) {
  return (
    <section className="mt-6 flex-1">
      <ActorFilterBar actors={actors} />
      <div className="mt-2">
        <RecommendationGrid items={recommendations} />
      </div>
    </section>
  )
}
