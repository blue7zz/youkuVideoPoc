"use client"

import { useState, useEffect } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { VideoCard } from "@/components/common/video-card"
import type { VideoCardItem } from "@/features/home/types"

type VideoRowProps = {
  /** 视频卡片数据列表 */
  items: VideoCardItem[]
  /** 卡片样式：poster（默认，竖版）| landscape（横版） */
  variant?: "poster" | "landscape"
  /** 额外的外层 className */
  className?: string
}

/**
 * VideoRow - Embla 水平滚动行组件
 *
 * 使用 Embla Carousel 实现水平滑动浏览视频卡片。
 * 左右箭头按钮在不可滚动时自动隐藏（opacity-0 + pointer-events-none）。
 * 每个 slide 宽度根据 variant 自动调整：
 *   - poster  → w-[160px]（竖版卡片较窄）
 *   - landscape → w-[280px]（横版卡片较宽）
 */
export function VideoRow({
  items,
  variant = "poster",
  className,
}: VideoRowProps) {
  // ---- Embla 初始化 ----
  // align: 'start' —— 卡片左对齐排列
  // slidesToScroll: 'auto' —— 每次滚动自动计算步长
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: "auto",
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

    // 初始化时同步一次箭头状态：Embla 构造完成时 select 已触发，
    // 但此时 handler 尚未注册，故需要手动调用一次
    onSelect()

    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi])

  // ---- 每个 slide 的宽度 ----
  const slideWidthClass =
    variant === "landscape" ? "w-[280px]" : "w-[160px]"

  // 公共箭头按钮样式
  const arrowBase =
    "absolute top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 shadow backdrop-blur-sm transition-opacity"

  return (
    <div className={cn("relative", className)}>
      {/* ---- 左箭头 ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        disabled={!canScrollPrev}
        aria-label="向左滚动"
        className={cn(arrowBase, "left-0", !canScrollPrev && "pointer-events-none opacity-0")}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* ---- Embla 滚动视口 ---- */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Embla 容器：flex 布局 + gap-4 间距 */}
        <div className="flex gap-4">
          {items.map((item) => (
            <div key={item.id} className={cn("flex-[0_0_auto]", slideWidthClass)}>
              <VideoCard item={item} variant={variant} />
            </div>
          ))}
        </div>
      </div>

      {/* ---- 右箭头 ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        disabled={!canScrollNext}
        aria-label="向右滚动"
        className={cn(arrowBase, "right-0", !canScrollNext && "pointer-events-none opacity-0")}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
