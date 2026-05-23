import { cn } from "@/lib/utils/cn"

type PlayerSkeletonProps = {
  className?: string
  message?: string
}

export function PlayerSkeleton({ className, message }: PlayerSkeletonProps) {
  return (
    <div
      className={cn(
        "relative aspect-video w-full bg-black animate-pulse rounded-lg overflow-hidden",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="h-16 w-16 rounded-full bg-white/10" />
        {message ? (
          <p className="text-sm font-medium text-white/70">{message}</p>
        ) : null}
      </div>
      {/* 底部控制栏占位 */}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/60 to-transparent">
        <div className="absolute bottom-3 left-4 h-1.5 w-1/3 rounded-full bg-white/20" />
      </div>
    </div>
  )
}
