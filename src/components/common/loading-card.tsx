import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils/cn"

type LoadingCardProps = {
  className?: string
  aspectRatio?: "poster" | "landscape"
}

export function LoadingCard({
  className,
  aspectRatio = "poster",
}: LoadingCardProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <Skeleton
        className={cn(
          "w-full rounded-lg",
          aspectRatio === "poster" ? "aspect-[3/4]" : "aspect-video",
        )}
      />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  )
}
