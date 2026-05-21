"use client"

import { cn } from "@/lib/utils/cn"

type WatchTabsProps = {
  activeTab: "video" | "discussion"
  onTabChange: (tab: "video" | "discussion") => void
}

export function WatchTabs({ activeTab, onTabChange }: WatchTabsProps) {
  return (
    <div className="flex border-b border-white/5">
      <button
        type="button"
        onClick={() => onTabChange("video")}
        className={cn(
          "px-4 py-2.5 text-sm font-medium transition-colors",
          activeTab === "video"
            ? "text-[#00A1D6] border-b-2 border-[#00A1D6]"
            : "text-gray-400 border-b-2 border-transparent hover:text-gray-300",
        )}
      >
        视频
      </button>
      <button
        type="button"
        onClick={() => onTabChange("discussion")}
        className={cn(
          "px-4 py-2.5 text-sm font-medium transition-colors",
          activeTab === "discussion"
            ? "text-[#00A1D6] border-b-2 border-[#00A1D6]"
            : "text-gray-400 border-b-2 border-transparent hover:text-gray-300",
        )}
      >
        讨论 <span className="text-gray-500 font-normal">249万+</span>
      </button>
    </div>
  )
}
