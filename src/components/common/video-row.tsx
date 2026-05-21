"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { VideoCard } from "@/components/common/video-card"
import type { VideoCardItem } from "@/features/home/types"

type VideoRowProps = {
  /** 视频卡片数据列表 */
  items: VideoCardItem[]
  /** 卡片样式：poster（默认，竖版）| landscape（横版） */
  variant?: "poster" | "landscape"
  /** 末尾"查看全部"卡片的目标链接 */
  viewAllHref?: string
  /** 额外的外层 className */
  className?: string
}

/**
 * VideoRow - Embla 水平滚动行组件
 *
 * 使用 Embla Carousel 实现水平滑动浏览视频卡片。
 * - 禁止手动拖拽（watchDrag: false），只能通过左右箭头滚动
 * - 左右箭头在容器 hover 时显示，无内容方向自动隐藏
 * - 末尾始终带一张"查看全部"卡片，向右滚动后可看到
 * - 每个 slide 宽度根据 variant 自动调整：
 *     poster  → w-[160px]（竖版卡片较窄）
 *     landscape → w-[280px]（横版卡片较宽）
 */
export function VideoRow({
  items,
  variant = "poster",
  viewAllHref,
  className,
}: VideoRowProps) {
  // ---- Embla 初始化 ----
  // align: 'start' —— 卡片左对齐排列
  // slidesToScroll: 'auto' —— 每次滚动自动计算步长
  // watchDrag: false —— 禁止鼠标拖拽滑动，仅允许通过箭头按钮控制
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: "auto",
    watchDrag: false,
  })

  // ---- 箭头按钮的可用状态 ----
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!emblaApi) return

    // 当选中的 slide 变化或 Embla 重新初始化时，同步箭头可用状态
    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
    }

    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)

    // 初始化时同步一次箭头状态
    onSelect()

    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi])

  // ---- 每个 slide 的宽度 ----
  const slideWidthClass =
    variant === "landscape" ? "w-[280px]" : "w-[160px]"

  return (
    <div className={cn("-mx-8 md:-mx-10 relative group/row", className)}>
      {/* ---- 左箭头（hover 时显示，位于卡片区域左侧 padding 中） ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        disabled={!canScrollPrev}
        aria-label="向左滚动"
        className={cn(
          "absolute left-1.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm",
          "opacity-0 group-hover/row:opacity-100 transition-opacity",
          !canScrollPrev && "pointer-events-none group-hover/row:opacity-0",
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* ---- Embla 滚动视口 ---- */}
      <div className="overflow-hidden mx-8 md:mx-10" ref={emblaRef}>
        {/* Embla 容器：flex 布局 + gap-4 间距 */}
        <div className="flex gap-4">
          {items.map((item) => (
            <div key={item.id} className={cn("flex-[0_0_auto]", slideWidthClass)}>
              <VideoCard item={item} variant={variant} />
            </div>
          ))}

          {/* ======== 末尾"查看全部"卡片 ======== */}
          {viewAllHref && (
            <div className={cn("flex-[0_0_auto]", slideWidthClass)}>
              <Link
                href={viewAllHref}
                className="group/view-all block"
                aria-label="查看全部"
              >
                {/* 与 poster 卡片等高的占位容器，渐变背景 */}
                <div className="relative aspect-[3/4] rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                  {/* 半透明中心渐变，突出中央图标区 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* 中央：箭头图标 + 文字 */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                    {/* 圆形箭头图标 */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-transform group-hover/view-all:scale-110 group-hover/view-all:bg-white/20">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                    {/* 底部文字 */}
                    <span className="text-xs text-white/80 font-medium">
                      查看全部
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ---- 右箭头（hover 时显示，位于卡片区域右侧 padding 中） ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        disabled={!canScrollNext}
        aria-label="向右滚动"
        className={cn(
          "absolute right-1.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm",
          "opacity-0 group-hover/row:opacity-100 transition-opacity",
          !canScrollNext && "pointer-events-none group-hover/row:opacity-0",
        )}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
