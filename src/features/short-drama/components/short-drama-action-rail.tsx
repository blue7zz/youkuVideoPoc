"use client"

import type { ReactNode } from "react"
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  MoreHorizontal,
  PlusCircle,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"
import type { ShortDramaItem } from "@/features/short-drama/types"

type ShortDramaActionRailProps = {
  item: ShortDramaItem
  onPrev: () => void
  onNext: () => void
  className?: string
}

function formatCount(n: number) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  return String(n)
}

export function ShortDramaActionRail({
  item,
  onPrev,
  onNext,
  className,
}: ShortDramaActionRailProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-5 md:right-4",
        className,
      )}
    >
      <div className="flex flex-col overflow-hidden rounded-full bg-black/40">
        <button
          type="button"
          onClick={onPrev}
          className="flex h-9 w-9 items-center justify-center text-white/90 hover:bg-white/10"
          aria-label="上一条"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex h-9 w-9 items-center justify-center text-white/90 hover:bg-white/10"
          aria-label="下一条"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>

      <ActionItem icon={<PlusCircle className="h-7 w-7" />} label="加追" />
      <ActionItem
        icon={<Heart className="h-7 w-7" />}
        label={formatCount(item.likes)}
      />
      <ActionItem
        icon={<MessageCircle className="h-7 w-7" />}
        label={formatCount(item.comments)}
      />
      <ActionItem
        icon={<MoreHorizontal className="h-7 w-7" />}
        label="更多"
      />
    </div>
  )
}

function ActionItem({
  icon,
  label,
}: {
  icon: ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      className="flex flex-col items-center gap-1 text-white/90 transition-opacity hover:opacity-80"
    >
      {icon}
      <span className="text-[11px] text-[#d0d0d4]">{label}</span>
    </button>
  )
}
