import {
  SHORT_DRAMA_STAGE_PADDING_CLASS,
  SITE_PAGE_BG_CLASS,
} from "@/components/layout/layout-constants"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaItem } from "@/features/short-drama/types"

type ShortDramaSlideShellProps =
  | { variant: "empty" }
  | { variant: "poster"; item: ShortDramaItem }

export function ShortDramaSlideShell(props: ShortDramaSlideShellProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full min-h-0",
        SHORT_DRAMA_STAGE_PADDING_CLASS,
        SITE_PAGE_BG_CLASS,
      )}
      aria-hidden
    >
      <div className="relative h-full w-full min-h-0 min-w-0 overflow-hidden rounded-lg bg-black">
        {props.variant === "poster" ? (
          <ImageWithFallback
            src={props.item.posterUrl}
            alt={props.item.title}
            fill
            containerClassName="h-full w-full"
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="h-full w-full bg-[#0a0a0c]" />
        )}
      </div>
    </div>
  )
}
