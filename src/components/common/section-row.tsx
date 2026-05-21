import { cn } from "@/lib/utils/cn"
import { SectionHeader } from "@/components/common/section-header"
import { VideoRow } from "@/components/common/video-row"
import type { VideoCardItem } from "@/features/home/types"

type SectionRowProps = {
  /** 区块标题，如"热播推荐"、"最新上线" */
  title: string
  /** 可选的"查看更多"跳转链接 */
  href?: string
  /** 视频卡片数据列表 */
  items: VideoCardItem[]
  /** 卡片样式：poster（默认，竖版）| landscape（横版） */
  variant?: "poster" | "landscape"
  /** 额外的外层 className */
  className?: string
}

/**
 * SectionRow - 首页内容行组件
 *
 * 由 SectionHeader（区块标题 + "查看更多"链接）和 VideoRow（水平滚动卡片）
 * 上下组合而成，是首页各内容分区的标准构建块。
 *
 * 使用示例：
 * ```tsx
 * <SectionRow title="热播推荐" href="/rank" items={hotVideos} variant="poster" />
 * ```
 */
export function SectionRow({
  title,
  href,
  items,
  variant = "poster",
  className,
}: SectionRowProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* 区块标题栏：左侧标题 + 右侧"查看更多"链接 */}
      <SectionHeader title={title} href={href} />
      {/* 水平滚动视频卡片行 */}
      <VideoRow items={items} variant={variant} />
    </div>
  )
}
