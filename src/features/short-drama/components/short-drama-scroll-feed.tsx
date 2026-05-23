"use client"

import { useEffect, useMemo, useRef, type RefObject } from "react"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaItem } from "@/features/short-drama/types"
import { useShortDramaScrollSync } from "@/features/short-drama/hooks/use-short-drama-scroll-sync"
import { ShortDramaSlide } from "@/features/short-drama/components/short-drama-slide"
import { ShortDramaSlideShell } from "@/features/short-drama/components/short-drama-slide-shell"
import {
  isInRenderWindow,
  shouldMountPlayer,
} from "@/features/short-drama/utils/short-drama-window"

type ShortDramaScrollFeedProps = {
  items: ShortDramaItem[]
  activeIndex: number
  onActiveIndexChange: (index: number) => void
  onPrev: () => void
  onNext: () => void
  resetKey: string
  scrollToIndexRef: RefObject<((index: number) => void) | null>
}

export function ShortDramaScrollFeed({
  items,
  activeIndex,
  onActiveIndexChange,
  onPrev,
  onNext,
  resetKey,
  scrollToIndexRef,
}: ShortDramaScrollFeedProps) {
  const itemsKey = useMemo(
    () => items.map((item) => item.id).join(","),
    [items],
  )

  const { containerRef, setSlideRef, scrollToIndex, resetScroll } =
    useShortDramaScrollSync({
      itemCount: items.length,
      itemsKey,
      onActiveIndexChange,
    })

  const scrollToIndexRefInternal = useRef(scrollToIndex)

  useEffect(() => {
    scrollToIndexRefInternal.current = scrollToIndex
  }, [scrollToIndex])

  useEffect(() => {
    scrollToIndexRef.current = (index: number) => {
      scrollToIndexRefInternal.current(index, "smooth")
    }
    return () => {
      scrollToIndexRef.current = null
    }
  }, [scrollToIndex, scrollToIndexRef])

  useEffect(() => {
    resetScroll("auto")
  }, [resetKey, resetScroll])

  if (items.length === 0) {
    return null
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-y-contain",
        "snap-y snap-mandatory scroll-smooth",
        "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
      )}
    >
      {items.map((item, index) => (
        <div
          key={item.id}
          ref={setSlideRef(index)}
          data-slide-index={index}
          className="h-full shrink-0 snap-start snap-always"
        >
          {shouldMountPlayer(index, activeIndex) ? (
            <ShortDramaSlide item={item} onPrev={onPrev} onNext={onNext} />
          ) : isInRenderWindow(index, activeIndex, items.length) ? (
            <ShortDramaSlideShell variant="poster" item={item} />
          ) : (
            <ShortDramaSlideShell variant="empty" />
          )}
        </div>
      ))}
    </div>
  )
}
