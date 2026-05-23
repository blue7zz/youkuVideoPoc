"use client"

import dynamic from "next/dynamic"
import type { VideoCardItem } from "@/features/home/types"
import type { WatchActor } from "@/features/watch/types"
import { WatchBelowFoldSkeleton } from "@/features/watch/components/watch-below-fold-skeleton"

const WatchPageBelowFold = dynamic(
  () =>
    import("@/features/watch/components/watch-page-below-fold").then((mod) => ({
      default: mod.WatchPageBelowFold,
    })),
  {
    ssr: false,
    loading: () => <WatchBelowFoldSkeleton />,
  },
)

type WatchPageBelowFoldLazyProps = {
  actors: WatchActor[]
  recommendations: VideoCardItem[]
}

export function WatchPageBelowFoldLazy({
  actors,
  recommendations,
}: WatchPageBelowFoldLazyProps) {
  return <WatchPageBelowFold actors={actors} recommendations={recommendations} />
}
