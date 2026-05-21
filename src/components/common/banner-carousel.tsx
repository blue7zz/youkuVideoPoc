"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { Play } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import type { EmblaCarouselType } from "embla-carousel"
import { cn } from "@/lib/utils/cn"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import type { BannerItem } from "@/features/home/types"

/** 横幅轮播组件属性 */
export type BannerCarouselProps = {
  /** 横幅数据列表 */
  items: BannerItem[]
  /** 自定义类名 */
  className?: string
}

/**
 * BannerCarousel - 首页横幅轮播
 *
 * 客户端组件。基于 Embla Carousel 实现，支持：
 * - 无限循环轮播
 * - 自动播放（5 秒间隔，交互时不暂停）
 * - 圆点指示器，显示当前激活的 slide
 * - 图片 + 渐变遮罩 + 文字覆盖层 + "立即观看"按钮
 */
export function BannerCarousel({ items, className }: BannerCarouselProps) {
  // 当前选中的 slide 索引（用于圆点指示器）
  const [selectedIndex, setSelectedIndex] = useState(0)

  // 初始化 Embla Carousel，配置无限循环 + 自动播放。
  // useEmblaCarousel 返回 [ref 回调, embla API 实例]
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [
      Autoplay({
        // 自动播放间隔 5 秒
        delay: 5000,
        // 用户交互（点击或拖拽）后不停止自动播放
        stopOnInteraction: false,
      }),
    ],
  )

  /**
   * slide 切换时的回调 —— 同步 selectedIndex 到当前 slide
   * 使用 useCallback 避免不必要的重创建
   */
  const onSelect = useCallback((api: EmblaCarouselType) => {
    if (!api) return
    setSelectedIndex(api.selectedScrollSnap())
  }, [])

  // 绑定 embla 事件：select 时更新圆点指示器
  useEffect(() => {
    if (!emblaApi) return
    // 监听 select 事件
    emblaApi.on("select", onSelect)
    // 组件卸载时取消监听
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onSelect])

  // 无数据时不渲染
  if (!items || items.length === 0) {
    return null
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* ========== Embla 轮播视口 ========== */}
      <div className="overflow-hidden w-full" ref={emblaRef}>
        {/* Embla 容器：flex 水平排列所有 slide */}
        <div className="flex">
          {items.map((item) => (
            /* 每个 slide 占满整个视口宽度，不可收缩 */
            <div
              key={item.id}
              className="flex-[0_0_100%] min-w-0 relative"
            >
              {/* 图片区域：Link 包裹，点击跳转 */}
              <Link href={item.href} className="block relative">
                <div className="aspect-[16/5] w-full relative overflow-hidden">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* 渐变遮罩：左侧深色到右侧透明，让文字更清晰 */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
              </Link>

              {/* 文字覆盖层：底部左对齐 */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 pointer-events-none">
                {/* 标题：大屏 4xl，小屏 2xl */}
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">
                  {item.title}
                </h2>

                {/* 描述文字（可选）：最多两行截断 */}
                {item.description && (
                  <p className="text-sm md:text-base text-gray-300 line-clamp-2 max-w-lg">
                    {item.description}
                  </p>
                )}

                {/* "立即观看"按钮 —— pointer-events-auto 恢复点击 */}
                <Link
                  href={item.href}
                  className="pointer-events-auto mt-4 inline-flex items-center gap-2 px-6 py-2 border border-white/40 text-white rounded-full text-sm hover:bg-white hover:text-black transition-colors"
                >
                  <Play className="h-4 w-4" />
                  <span>立即观看</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== 圆点指示器 ========== */}
      {items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              // 点击圆点切换到对应 slide
              onClick={() => emblaApi?.scrollTo(index)}
              className={cn(
                // 圆点基本样式
                "w-2 h-2 rounded-full transition-colors",
                // 当前激活：纯白
                index === selectedIndex
                  ? "bg-white"
                  : // 非激活：半透明白色
                    "bg-white/40",
              )}
              aria-label={`第 ${index + 1} 张横幅`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
