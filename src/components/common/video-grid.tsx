import { cn } from "@/lib/utils/cn"
import { VideoCard } from "@/components/common/video-card"
import type { VideoCardItem } from "@/features/home/types"

type VideoGridProps = {
  /** 视频卡片数据列表 */
  items: VideoCardItem[]
  /** 卡片样式：poster（默认，竖版）| landscape（横版） */
  variant?: "poster" | "landscape"
  /** 额外的外层 className */
  className?: string
}

/**
 * VideoGrid - 响应式视频网格组件
 *
 * 基于 CSS Grid 的自适应布局，不同屏幕宽度自动调整列数：
 *   ≤640px  → 2 列
 *   sm(640) → 3 列
 *   md(768) → 4 列
 *   lg(1024)→ 5 列
 *   xl(1280)→ 6 列
 *
 * 统一 gap-4 间距，每个格子内的卡片由 VideoCard 处理具体样式。
 */
export function VideoGrid({
  items,
  variant = "poster",
  className,
}: VideoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6",
        className,
      )}
    >
      {items.map((item) => (
        <VideoCard key={item.id} item={item} variant={variant} />
      ))}
    </div>
  )
}
