import { cn } from "@/lib/utils/cn"

type PlayerSkeletonProps = {
  className?: string
}

export function PlayerSkeleton({ className }: PlayerSkeletonProps) {
  return (
    <div
      className={cn(
        "relative aspect-video w-full bg-black animate-pulse rounded-lg overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {/* 中央播放按钮占位 */}
        <div className="h-16 w-16 rounded-full bg-white/10" />
      </div>
      {/* 底部控制栏占位 */}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/60 to-transparent">
        <div className="absolute bottom-3 left-4 h-1.5 w-1/3 rounded-full bg-white/20" />
      </div>
    </div>
  )
}
