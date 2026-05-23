"use client"

import { ChevronDown, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils/cn"

type FilterTopBarProps = {
  summary: string
  showSummary: boolean
  onBack: () => void
  onSummaryClick: () => void
}

export function FilterTopBar({
  summary,
  showSummary,
  onBack,
  onSummaryClick,
}: FilterTopBarProps) {
  return (
    <div className="sticky top-0 z-20 flex h-14 shrink-0 items-center bg-[#16161a]">
      <button
        type="button"
        onClick={onBack}
        className="relative flex w-[120px] shrink-0 cursor-pointer items-center"
        aria-label="返回"
      >
        <ChevronLeft className="absolute left-0 h-5 w-5 text-white" />
        <span className="ml-[75px] text-lg font-medium text-white">返回</span>
      </button>

      <button
        type="button"
        onClick={onSummaryClick}
        className={cn(
          "mx-auto flex max-w-[60%] flex-1 items-center justify-center gap-1 truncate text-sm text-[#ccc] transition-opacity",
          !showSummary && "pointer-events-none opacity-0",
        )}
        aria-hidden={!showSummary}
      >
        <span className="truncate">{summary}</span>
        <ChevronDown className="h-3 w-3 shrink-0" />
      </button>

      <div className="w-[120px] shrink-0" aria-hidden />
    </div>
  )
}
