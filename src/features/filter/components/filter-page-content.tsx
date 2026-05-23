"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { EmptyState } from "@/components/common/empty-state"
import { Skeleton } from "@/components/ui/skeleton"
import { getFilterVideos } from "@/features/filter/api/get-filter-videos"
import { FilterTopBar } from "@/features/filter/components/filter-top-bar"
import { FilterTagPanel } from "@/features/filter/components/filter-tag-panel"
import { FilterVideoGrid } from "@/features/filter/components/filter-video-grid"
import { useFilterParams } from "@/features/filter/hooks/use-filter-params"
import type { FilterPageData } from "@/features/filter/types"

type FilterPageContentProps = {
  initialData: FilterPageData
}

export function FilterPageContent({ initialData }: FilterPageContentProps) {
  const router = useRouter()
  const scrollRef = useRef<HTMLDivElement>(null)
  const tagObserverRef = useRef<HTMLDivElement>(null)
  const { state, summary, setFilterValue } = useFilterParams()

  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(false)
  const [showSummary, setShowSummary] = useState(true)

  const filterKey = JSON.stringify(state)
  const initialFilterKeyRef = useRef(filterKey)

  useEffect(() => {
    if (filterKey === initialFilterKeyRef.current) return

    let cancelled = false
    setLoading(true)

    getFilterVideos(state)
      .then((result) => {
        if (!cancelled) setData(result)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [filterKey, state])

  useEffect(() => {
    const target = tagObserverRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowSummary(entry.boundingClientRect.bottom >= 80)
        })
      },
      { rootMargin: "200px 0px 200px 0px", threshold: [0, 1] },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const handleBack = useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }, [router])

  const scrollToTop = useCallback(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col bg-[#16161a] text-white">
      <div className="shrink-0 px-[46px]">
        <FilterTopBar
          summary={summary}
          showSummary={showSummary}
          onBack={handleBack}
          onSummaryClick={scrollToTop}
        />
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto [scrollbar-color:#303439_transparent] [scrollbar-width:thin]"
      >
        <div className="px-[46px] pb-8">
          <FilterTagPanel
            observerRef={tagObserverRef}
            state={state}
            onTypeChange={(value) => setFilterValue("type", value)}
            onDimensionChange={(key, value) => setFilterValue(key, value)}
          />

          <div className="mt-7">
            {loading ? (
              <FilterGridSkeleton />
            ) : data.items.length === 0 ? (
              <EmptyState
                title="很抱歉，没有筛选到相关视频"
                description="试试调整筛选条件"
              />
            ) : (
              <FilterVideoGrid items={data.items} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
      {Array.from({ length: 14 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="aspect-[3/4] w-full rounded-lg" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  )
}
