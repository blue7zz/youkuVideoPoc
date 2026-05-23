"use client"

import Link from "next/link"
import type { VideoCardItem } from "@/features/home/types"
import { cn } from "@/lib/utils/cn"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import { Badge } from "@/components/common/badge"
import { ScoreBadge } from "@/components/common/score-badge"
import { prefetchDPlayer } from "@/features/player/lib/prefetch-dplayer"

function prefetchWatchPlayer(href: string) {
  if (href.startsWith("/watch/")) {
    prefetchDPlayer()
  }
}

// ============================================================
// VideoCardItem.badge 中文值 → Badge 组件 variant 英文值的映射
// Badge 组件内部已预置各 variant 的默认中文 label，此处仅需映射 variant 键
// ============================================================
const BADGE_VARIANT_MAP = {
  VIP: "vip" as const,
  独播: "exclusive" as const,
  首播: "premiere" as const,
  热播: "hot" as const,
  限免: "free" as const,
  更新: "update" as const,
}

// ============================================================
// 竖版海报卡片 —— 适用于首页网格 / 频道页 / 搜索结果等场景
// 封面比例 3:4，hover 时封面放大，标题变主色
// badgePosition: "right"（默认，右上角）| "left"（左上角，仿优酷首页）
// ============================================================
function VideoCardPoster({ item, badgePosition = "right" }: { item: VideoCardItem; badgePosition?: "left" | "right" }) {
  return (
    <Link
      href={item.href}
      className="group/card block"
      aria-label={`观看 ${item.title}`}
      onMouseEnter={() => prefetchWatchPlayer(item.href)}
      onFocus={() => prefetchWatchPlayer(item.href)}
    >
      {/* ---- 封面区域 ---- */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
        <ImageWithFallback
          src={item.coverUrl}
          alt={item.title}
          fill
          sizes="(min-width: 1280px) 200px, (min-width: 768px) 25vw, 45vw"
          className="object-cover transition-transform duration-300 group-hover/card:scale-105"
          containerClassName="h-full w-full"
        />

        {/* 角标区：根据 badgePosition 决定 left/right 定位 */}
        <div
          className={cn(
            "absolute top-1.5 flex flex-col gap-1",
            badgePosition === "left" ? "left-1.5 items-start" : "right-1.5 items-end",
          )}
        >
          {item.badge && (
            <Badge variant={BADGE_VARIANT_MAP[item.badge]}>{item.badge}</Badge>
          )}
          {item.score !== undefined && <ScoreBadge score={item.score} />}
        </div>
      </div>

      {/* ---- 信息区域 ---- */}
      <div className="mt-2 space-y-1">
        {/* 标题：单行截断，白色不变 */}
        <p className="text-sm font-medium leading-snug line-clamp-1 text-white">
          {item.title}
        </p>
        {/* 副标题（可选）：单行截断，弱化色彩 */}
        {item.subtitle && (
          <p className="text-xs text-muted-foreground line-clamp-1">
            {item.subtitle}
          </p>
        )}
      </div>
    </Link>
  )
}

// ============================================================
// 横版卡片 —— 适用于侧边栏推荐 / 紧凑列表 / 继续观看等场景
// 封面比例 16:9，左侧封面 + 右侧信息，支持 updateText 显示
// ============================================================
function VideoCardLandscape({ item }: { item: VideoCardItem }) {
  return (
    <Link
      href={item.href}
      className="group flex gap-3"
      aria-label={`观看 ${item.title}`}
      onMouseEnter={() => prefetchWatchPlayer(item.href)}
      onFocus={() => prefetchWatchPlayer(item.href)}
    >
      {/* ---- 左侧封面 ---- */}
      <div className="relative w-40 shrink-0 overflow-hidden rounded-lg">
        <div className="aspect-video">
          <ImageWithFallback
            src={item.coverUrl}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            containerClassName="h-full w-full"
          />
        </div>
      </div>

      {/* ---- 右侧信息区域 ---- */}
      <div className="flex min-w-0 flex-1 flex-col justify-center space-y-1">
        {/* 标题：最多两行截断 */}
        <p className="text-sm font-medium leading-snug line-clamp-2">
          {item.title}
        </p>
        {/* 副标题（可选） */}
        {item.subtitle && (
          <p className="text-xs text-muted-foreground line-clamp-1">
            {item.subtitle}
          </p>
        )}
        {/* 角标（可选） */}
        {item.badge && (
          <div>
            <Badge variant={BADGE_VARIANT_MAP[item.badge]}>{item.badge}</Badge>
          </div>
        )}
        {/* 更新信息（可选）：如"更新至 12 集" */}
        {item.updateText && (
          <p className="text-xs text-muted-foreground">{item.updateText}</p>
        )}
      </div>
    </Link>
  )
}

// ============================================================
// VideoCard —— 导出组件
// 根据 variant 属性选择竖版海报 / 横版卡片子组件
// ============================================================

type VideoCardProps = {
  /** 视频卡片数据 */
  item: VideoCardItem
  /** 展示样式：poster（默认，竖版海报）| landscape（横版布局） */
  variant?: "poster" | "landscape"
  /** 角标位置（仅 poster 生效）：right（默认，右上角）| left（左上角） */
  badgePosition?: "left" | "right"
  /** 额外的外层 className */
  className?: string
}

/**
 * VideoCard - 核心视频卡片组件
 * 统一入口，根据 variant 自动选择 Poster 或 Landscape 布局
 */
export function VideoCard({
  item,
  variant = "poster",
  badgePosition,
  className,
}: VideoCardProps) {
  return (
    <div className={className}>
      {variant === "landscape" ? (
        <VideoCardLandscape item={item} />
      ) : (
        <VideoCardPoster item={item} badgePosition={badgePosition} />
      )}
    </div>
  )
}
