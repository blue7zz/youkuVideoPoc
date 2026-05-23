import Link from "next/link"
import { cn } from "@/lib/utils/cn"
import { ImageWithFallback } from "@/components/common/image-with-fallback"
import type { FilterVideoItem } from "@/features/filter/types"

type FilterVideoCardProps = {
  item: FilterVideoItem
}

export function FilterVideoCard({ item }: FilterVideoCardProps) {
  return (
    <Link href={item.href} className="group block cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-[#1d1e20]">
        <div className="relative aspect-[3/4] w-full">
          <ImageWithFallback
            src={item.coverUrl}
            alt={item.title}
            fill
            sizes="(min-width: 1536px) 14vw, (min-width: 1280px) 16vw, 20vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            containerClassName="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-10 bg-gradient-to-t from-black/80 to-transparent" />
          {item.mark ? (
            <span
              className={cn(
                "absolute right-1.5 top-1.5 z-[2] rounded px-1.5 text-xs leading-[19px] text-white",
                item.mark === "独播" &&
                  "bg-gradient-to-r from-[#00a9f5] to-[#00d4ff]",
                item.mark === "VIP" &&
                  "bg-gradient-to-r from-[#c9a227] to-[#e8c547] text-[#1a1a1a]",
              )}
            >
              {item.mark}
            </span>
          ) : null}
        </div>
      </div>
      <p className="mt-2 truncate text-base leading-[22px] text-white/60 transition-colors group-hover:text-white">
        {item.title}
      </p>
      {item.tags.length > 0 ? (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="truncate text-sm leading-5 text-white/40"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  )
}
