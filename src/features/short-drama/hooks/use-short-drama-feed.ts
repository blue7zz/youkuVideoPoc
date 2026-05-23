"use client"

import { useMemo, useState, type MutableRefObject } from "react"
import type {
  ShortDramaCategory,
  ShortDramaItem,
} from "@/features/short-drama/types"

export function useShortDramaFeed(
  items: ShortDramaItem[],
  initialCategory: ShortDramaCategory = "hot",
  scrollToIndexRef?: MutableRefObject<((index: number) => void) | null>,
) {
  const [activeCategory, setActiveCategory] =
    useState<ShortDramaCategory>(initialCategory)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredItems = useMemo(() => {
    if (activeCategory === "watched") {
      return items.slice(0, 1)
    }
    const matched = items.filter((item) =>
      item.categories.includes(activeCategory),
    )
    return matched.length > 0 ? matched : items
  }, [items, activeCategory])

  const safeIndex = Math.min(
    currentIndex,
    Math.max(filteredItems.length - 1, 0),
  )
  const currentItem = filteredItems[safeIndex] ?? items[0]

  const goPrev = () => {
    const nextIndex =
      safeIndex <= 0 ? filteredItems.length - 1 : safeIndex - 1
    scrollToIndexRef?.current?.(nextIndex)
  }

  const goNext = () => {
    const nextIndex =
      safeIndex >= filteredItems.length - 1 ? 0 : safeIndex + 1
    scrollToIndexRef?.current?.(nextIndex)
  }

  const selectCategory = (category: ShortDramaCategory) => {
    setActiveCategory(category)
    setCurrentIndex(0)
  }

  return {
    activeCategory,
    selectCategory,
    filteredItems,
    currentItem,
    currentIndex: safeIndex,
    setCurrentIndex,
    goPrev,
    goNext,
  }
}
