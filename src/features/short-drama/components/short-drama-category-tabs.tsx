"use client"

import { ChevronDown } from "lucide-react"
import { SITE_PAGE_BG_CLASS } from "@/components/layout/layout-constants"
import { cn } from "@/lib/utils/cn"
import type {
  ShortDramaCategory,
  ShortDramaCategoryTab,
} from "@/features/short-drama/types"

const TABS: ShortDramaCategoryTab[] = [
  { id: "watched", label: "看过" },
  { id: "hot", label: "热门" },
  { id: "recommended", label: "推荐" },
  { id: "hot-rank", label: "热播榜" },
  { id: "new-rank", label: "新剧榜" },
  { id: "urban", label: "都市" },
  { id: "ancient", label: "古风" },
  { id: "sweet", label: "甜宠" },
  { id: "time-travel", label: "穿越" },
  { id: "rich", label: "豪门" },
  { id: "rebirth", label: "重生" },
  { id: "marriage-first", label: "先婚后爱" },
  { id: "identity-reverse", label: "身份反转" },
  { id: "revenge", label: "复仇" },
]

type ShortDramaCategoryTabsProps = {
  activeCategory: ShortDramaCategory
  onSelect: (category: ShortDramaCategory) => void
}

export function ShortDramaCategoryTabs({
  activeCategory,
  onSelect,
}: ShortDramaCategoryTabsProps) {
  return (
    <div
      className={cn(
        "flex h-12 shrink-0 items-center gap-1 border-b border-white/5 px-4",
        SITE_PAGE_BG_CLASS,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto scrollbar-none">
        {TABS.map((tab) => {
          const isActive = activeCategory === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              className={cn(
                "shrink-0 whitespace-nowrap text-[15px] transition-colors",
                isActive
                  ? "font-semibold text-white"
                  : "text-[#8a8a8e] hover:text-[#c8c8cc]",
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <button
        type="button"
        className="ml-2 flex shrink-0 items-center gap-1 rounded-md bg-[#2a2a30] px-3 py-1.5 text-sm text-[#b0b0b4] hover:bg-[#35353c] hover:text-white"
      >
        更多
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  )
}
