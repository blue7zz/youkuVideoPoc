"use client"

import { useCallback, useEffect, useRef } from "react"

type UseShortDramaScrollSyncOptions = {
  itemCount: number
  itemsKey: string
  onActiveIndexChange: (index: number) => void
}

export function useShortDramaScrollSync({
  itemCount,
  itemsKey,
  onActiveIndexChange,
}: UseShortDramaScrollSyncOptions) {
  const containerRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const onActiveIndexChangeRef = useRef(onActiveIndexChange)

  useEffect(() => {
    onActiveIndexChangeRef.current = onActiveIndexChange
  }, [onActiveIndexChange])

  const setSlideRef = useCallback((index: number) => {
    return (el: HTMLDivElement | null) => {
      slideRefs.current[index] = el
    }
  }, [])

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const el = slideRefs.current[index]
      if (!el) return
      el.scrollIntoView({ block: "start", behavior })
    },
    [],
  )

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, itemCount)
  }, [itemCount])

  useEffect(() => {
    const root = containerRef.current
    if (!root || itemCount === 0) return

    let observer: IntersectionObserver | undefined
    let rafId = 0

    const setup = () => {
      const ratios = new Map<number, number>()

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const index = Number(
              (entry.target as HTMLElement).dataset.slideIndex,
            )
            if (Number.isNaN(index)) continue
            ratios.set(index, entry.intersectionRatio)
          }

          let bestIndex = 0
          let bestRatio = 0
          for (const [index, ratio] of ratios) {
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestIndex = index
            }
          }

          if (bestRatio >= 0.55) {
            onActiveIndexChangeRef.current(bestIndex)
          }
        },
        {
          root,
          threshold: [0, 0.25, 0.5, 0.75, 1],
        },
      )

      for (let i = 0; i < itemCount; i++) {
        const slide = slideRefs.current[i]
        if (slide) observer.observe(slide)
      }
    }

    rafId = requestAnimationFrame(() => {
      requestAnimationFrame(setup)
    })

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [itemCount, itemsKey])

  const resetScroll = useCallback(
    (behavior: ScrollBehavior = "auto") => {
      scrollToIndex(0, behavior)
      onActiveIndexChangeRef.current(0)
    },
    [scrollToIndex],
  )

  return {
    containerRef,
    setSlideRef,
    scrollToIndex,
    resetScroll,
  }
}
