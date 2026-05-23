"use client"

import { ChevronLeft } from "lucide-react"

type FilterTopBarProps = {
  onBack: () => void
}

export function FilterTopBar({ onBack }: FilterTopBarProps) {
  return (
    <div className="sticky top-0 z-20 flex h-14 shrink-0 items-center bg-[#16161a]">
      <button
        type="button"
        onClick={onBack}
        className="relative flex cursor-pointer items-center"
        aria-label="返回"
      >
        <ChevronLeft className="h-5 w-5 text-white" />
        <span className="ml-2 text-lg font-medium text-white">返回</span>
      </button>
    </div>
  )
}
