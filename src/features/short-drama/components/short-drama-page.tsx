"use client"

import { useRef } from "react"
import {
  SITE_CONTENT_HEIGHT_CLASS,
  SITE_PAGE_BG_CLASS,
} from "@/components/layout/layout-constants"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaFeedData } from "@/features/short-drama/types"
import { useShortDramaFeed } from "@/features/short-drama/hooks/use-short-drama-feed"
import { ShortDramaCategoryTabs } from "@/features/short-drama/components/short-drama-category-tabs"
import { ShortDramaScrollFeed } from "@/features/short-drama/components/short-drama-scroll-feed"

type ShortDramaPageProps = {
  data: ShortDramaFeedData
}

export function ShortDramaPage({ data }: ShortDramaPageProps) {
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null)

  const {
    activeCategory,
    selectCategory,
    filteredItems,
    currentIndex,
    setCurrentIndex,
    goPrev,
    goNext,
  } = useShortDramaFeed(data.items, "hot", scrollToIndexRef)

  if (filteredItems.length === 0) {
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
      <ShortDramaScrollFeed
        items={filteredItems}
        activeIndex={currentIndex}
        onActiveIndexChange={setCurrentIndex}
        onPrev={goPrev}
        onNext={goNext}
        resetKey={activeCategory}
        scrollToIndexRef={scrollToIndexRef}
      />
    </div>
  )
}
