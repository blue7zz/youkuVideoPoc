"use client"

import {
  SITE_CONTENT_HEIGHT_CLASS,
  SITE_PAGE_BG_CLASS,
} from "@/components/layout/layout-constants"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaFeedData } from "@/features/short-drama/types"
import { useShortDramaFeed } from "@/features/short-drama/hooks/use-short-drama-feed"
import { ShortDramaCategoryTabs } from "@/features/short-drama/components/short-drama-category-tabs"
import { ShortDramaStage } from "@/features/short-drama/components/short-drama-stage"

type ShortDramaPageProps = {
  data: ShortDramaFeedData
}

export function ShortDramaPage({ data }: ShortDramaPageProps) {
  const {
    activeCategory,
    selectCategory,
    currentItem,
    goPrev,
    goNext,
  } = useShortDramaFeed(data.items, "hot")

  if (!currentItem) {
    return (
      <div
        className={cn(
          "flex items-center justify-center overflow-hidden text-[#8a8a8e]",
          SITE_CONTENT_HEIGHT_CLASS,
          SITE_PAGE_BG_CLASS,
        )}
      >
        暂无短剧内容
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden",
        SITE_CONTENT_HEIGHT_CLASS,
        SITE_PAGE_BG_CLASS,
      )}
    >
      <ShortDramaCategoryTabs
        activeCategory={activeCategory}
        onSelect={selectCategory}
      />
      <ShortDramaStage
        key={currentItem.id}
        item={currentItem}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  )
}
