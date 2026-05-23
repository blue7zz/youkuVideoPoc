"use client"

import Image from "next/image"
import { BarChart3, ChevronRight } from "lucide-react"
import type { ShortDramaItem } from "@/features/short-drama/types"

type ShortDramaInfoCardProps = {
  item: ShortDramaItem
}

export function ShortDramaInfoCard({ item }: ShortDramaInfoCardProps) {
  return (
    <div className="pointer-events-auto absolute bottom-24 left-3 z-20 w-[min(340px,calc(100%-4rem))] rounded-xl bg-black/55 p-3 backdrop-blur-sm md:left-4">
      <div className="flex gap-3">
        <div className="relative h-[88px] w-[66px] shrink-0 overflow-hidden rounded-md">
          <Image
            src={item.posterUrl}
            alt={item.title}
            fill
            className="object-cover"
            sizes="66px"
          />
          {item.badge === "HOT" && (
            <span className="absolute left-0 top-0 rounded-br-md bg-[#3b82f6] px-1.5 py-0.5 text-[10px] font-medium leading-none text-white">
              爆好剧 HOT
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-1 text-[15px] font-medium text-white">
            {item.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-[#b8b8bc]"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-1 line-clamp-1 text-[12px] text-[#8a8a8e]">
            {item.hook}
          </p>
        </div>
      </div>
      <button
        type="button"
        className="mt-2.5 flex w-full items-center justify-between rounded-lg bg-black/40 px-3 py-2 text-[13px] text-[#d0d0d4] hover:bg-black/55"
      >
        <span>{item.episodeCount}集全</span>
        <span className="flex items-center gap-1.5 text-white">
          <BarChart3 className="h-3.5 w-3.5 text-[#8a8a8e]" />
          第{item.currentEpisode}集
          <ChevronRight className="h-4 w-4" />
        </span>
      </button>
    </div>
  )
}
