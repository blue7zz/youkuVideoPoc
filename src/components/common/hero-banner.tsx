import Link from "next/link"
import { Play, Plus } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import { Badge } from "@/components/common/badge"
import { ThumbnailStrip } from "@/components/common/thumbnail-strip"
import type { HeroBannerData } from "@/features/home/types"

type HeroBannerProps = {
  /** Hero 区域数据 */
  data: HeroBannerData
  /** 额外的外层 className */
  className?: string
}

/**
 * HeroBanner — 首页顶部英雄区（公共组件）
 *
 * 仿优酷首页"我们的爸爸2"布局，包含：
 * 1. 全宽背景大图 + 黑色渐变遮罩
 * 2. 左侧垂直排列：标题(含橙色强调字) → 角标行 → 简介(2行截断) → 播放/追按钮
 * 3. 底部缩略图条（ThumbnailStrip）
 *
 * 可在频道页用作"频道主打内容"展示。
 */
export function HeroBanner({ data, className }: HeroBannerProps) {
  const {
    imageUrl,
    title,
    titleAccent,
    badges,
    description,
    playHref,
    followHref,
    thumbnails,
  } = data

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        className,
      )}
    >
      {/* ======== 背景大图 + 渐变遮罩 ======== */}
      <div className="relative w-full aspect-[16/5] min-h-[420px]">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          containerClassName="h-full w-full"
        />

        {/* 自上而下的黑色渐变遮罩，让下方文字/按钮清晰可读 */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* ======== 左侧信息区 ======== */}
        <div className="relative z-10 flex flex-col justify-center h-full max-w-2xl px-8 py-12">
          {/* 标题：主体用白色、强调字（如数字"2"）用橙色 */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            {titleAccent ? (
              <>
                {title}
                <span className="text-[#FF6A00]">{titleAccent}</span>
              </>
            ) : (
              title
            )}
          </h1>

          {/* 角标行：如 VIP（金色）、独播（橙色）、更新至XX集 */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {badges.map((badge) => (
              <Badge key={badge.label} variant={badge.variant}>
                {badge.label}
              </Badge>
            ))}
          </div>

          {/* 简介：最多 2 行截断，半透明白色 */}
          <p className="mt-3 text-sm text-white/80 line-clamp-2 max-w-lg leading-relaxed">
            {description}
          </p>

          {/* 操作按钮行 */}
          <div className="flex items-center gap-3 mt-6">
            {/* 播放按钮：白底黑字，胶囊形 */}
            <Link
              href={playHref}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold transition-transform hover:scale-105 active:scale-95"
            >
              <Play className="h-4 w-4 fill-black" />
              <span>播放</span>
            </Link>

            {/* 追剧按钮：半透明底白字，胶囊形 */}
            {followHref && (
              <Link
                href={followHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 text-white text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                <Plus className="h-4 w-4" />
                <span>追</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ======== 底部缩略图条 ======== */}
      <div className="relative -mt-2 pb-6 px-8">
        <ThumbnailStrip items={thumbnails} />
      </div>
    </section>
  )
}
