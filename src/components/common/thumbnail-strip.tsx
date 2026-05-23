"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import { Badge } from "@/components/common/badge"
import type { ThumbnailItem } from "@/features/home/types"

/** VideoCardItem.badge → Badge variant 映射 */
const BADGE_VARIANT_MAP = {
  VIP: "vip" as const,
  独播: "exclusive" as const,
  首播: "premiere" as const,
  热播: "hot" as const,
  限免: "free" as const,
  更新: "update" as const,
}

type ThumbnailStripProps = {
  /** 缩略图数据列表 */
  items: ThumbnailItem[]
  /** 额外的外层 className */
  className?: string
}

/**
 * ThumbnailStrip — 横版缩略图水平滚动条
 *
 * 位于 Hero 区域底部，展示 4 张横版卡片，支持左右箭头翻页。
 * 基于 Embla Carousel 实现，每张卡片为横版布局（16:9 封面 + 标题覆盖层 + 可选角标）。
 * 后续可在视频详情页、频道页复用展示相关推荐。
 */
export function ThumbnailStrip({ items, className }: ThumbnailStripProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  })

  // 左右箭头可用状态
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
    }

    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    onSelect()

    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi])

  if (!items || items.length === 0) return null

  return (
    <div className={cn("relative", className)}>
      {/* ---- 左箭头 ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        disabled={!canScrollPrev}
        aria-label="向左滚动缩略图"
        className={cn(
          "absolute left-0 top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity",
          !canScrollPrev && "pointer-events-none opacity-0",
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* ---- Embla 滚动视口 ---- */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Embla 容器：flex + gap-3 */}
        <div className="flex gap-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex-[0_0_auto] w-[220px] shrink-0"
              aria-label={`观看 ${item.title}`}
            >
              {/* 横版封面：圆角、hover 放大 */}
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={item.coverUrl}
                  alt={item.title}
                  fill
                  sizes="220px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  containerClassName="h-full w-full"
                />

                {/* 左上角 VIP 角标 */}
                {item.badge && (
                  <div className="absolute left-1.5 top-1.5">
                    <Badge variant={BADGE_VARIANT_MAP[item.badge]}>
                      {item.badge}
                    </Badge>
                  </div>
                )}

                {/* 底部标题覆盖层：渐变遮罩 + 白色标题 */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pt-6 pb-1.5 px-2">
                  <p className="text-xs text-white line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ---- 右箭头 ---- */}
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        disabled={!canScrollNext}
        aria-label="向右滚动缩略图"
        className={cn(
          "absolute right-0 top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity",
          !canScrollNext && "pointer-events-none opacity-0",
        )}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
