"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { VideoRow } from "@/components/common/video-row"
import { mockFollowSectionPage } from "@/mocks/home"
import type { FollowSection } from "@/features/home/types"

type FollowSectionListProps = {
  /** 首次渲染的分组数据（模拟 SSR 首屏） */
  initialSections: FollowSection[]
  /** 额外的外层 className */
  className?: string
}

/**
 * FollowSectionList — 追剧分组列表（支持无限滚动分页）
 *
 * 客户端组件。初始渲染首屏分组数据，滚动到底部时通过 IntersectionObserver
 * 触发加载下一页，新数据追加到列表末尾。所有数据加载完毕后隐藏加载指示器。
 *
 * 每个分组使用 SectionHeader（标题 + "换一换"链接）+ VideoRow（水平滚动卡片行）。
 */
export function FollowSectionList({
  initialSections,
  className,
}: FollowSectionListProps) {
  // 当前所有已加载的分组数据
  const [sections, setSections] = useState<FollowSection[]>(initialSections)
  // 当前正在加载的页码（null 表示未加载中）
  const [loading, setLoading] = useState(false)
  // 是否所有数据已加载完毕
  const [allLoaded, setAllLoaded] = useState(
    initialSections.every((s) => !s.hasMore),
  )

  // IntersectionObserver 目标元素 ref
  const sentinelRef = useRef<HTMLDivElement>(null)

  /** 加载下一页数据 */
  const loadNextPage = useCallback(async () => {
    if (loading || allLoaded) return

    const target = sections.find((s) => s.hasMore)
    if (!target) {
      setAllLoaded(true)
      return
    }

    setLoading(true)

    try {
      const nextPage = target.page + 1
      const nextSection = mockFollowSectionPage(target.name, nextPage)

      if (nextSection) {
        setSections((prev) => {
          const updated = prev.map((s) =>
            s.name === nextSection.name ? nextSection : s,
          )
          return updated
        })

        if (!nextSection.hasMore) {
          const remaining = sections.filter((s) => s.name !== nextSection.name)
          if (remaining.every((s) => !s.hasMore)) {
            setAllLoaded(true)
          }
        }
      } else {
        setAllLoaded(true)
      }
    } finally {
      setLoading(false)
    }
  }, [loading, allLoaded, sections])

  // IntersectionObserver 监听底部哨兵元素
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadNextPage()
        }
      },
      { rootMargin: "200px" },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadNextPage])

  // 计算每个分组的"查看全部"链接
  const getViewAllHref = (section: FollowSection) =>
    `/channel/${section.slug}`

  return (
    <div className={className}>
      {/* ======== 分组列表 ======== */}
      {sections.map((section) => (
        <section key={`${section.name}-${section.page}`} className="mb-10">
          {/* 分组标题行：左侧名称 + 右侧"换一换"/"查看更多" */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">{section.name}</h2>
            <Link
              href={getViewAllHref(section)}
              className="inline-flex items-center gap-0.5 text-xs text-gray-400 transition-colors hover:text-gray-200"
            >
              换一换
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          {/* 水平滚动卡片行 */}
          <VideoRow
            items={section.items}
            variant="poster"
            viewAllHref={getViewAllHref(section)}
          />
        </section>
      ))}

      {/* ======== 底部哨兵 + 加载状态 ======== */}
      <div ref={sentinelRef} className="flex items-center justify-center py-6">
        {loading && (
          <p className="text-sm text-gray-500">加载中...</p>
        )}
        {allLoaded && sections.length > 0 && (
          <p className="text-xs text-gray-600">— 已经到底啦 —</p>
        )}
      </div>
    </div>
  )
}
