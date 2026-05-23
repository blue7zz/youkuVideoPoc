import Image from "next/image"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils/cn"

type PlayerLoadingOverlayProps = {
  poster?: string
  message: string
  className?: string
  /** standalone: 自带 aspect-video 容器；overlay: 铺满父级 relative 容器 */
  variant?: "standalone" | "overlay"
}

export function PlayerLoadingOverlay({
  poster,
  message,
  className,
  variant = "standalone",
}: PlayerLoadingOverlayProps) {
  const content = (
    <>
      {poster ? (
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-3">
        <Loader2
          className="h-10 w-10 animate-spin text-white"
          aria-hidden
        />
        <p className="text-sm font-medium text-white/90">{message}</p>
      </div>
    </>
  )

  if (variant === "overlay") {
    return (
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-10 overflow-hidden bg-black",
          className,
        )}
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        {content}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-lg bg-black",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {content}
    </div>
  )
}
