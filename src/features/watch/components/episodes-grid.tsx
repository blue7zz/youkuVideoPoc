"use client"

import { useState } from "react"
import { Play, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import type { EpisodeItem } from "@/features/watch/types"

type EpisodesGridProps = {
  episodes: EpisodeItem[]
  onEpisodeClick?: (episodeNo: number) => void
}

const INITIAL_VISIBLE = 18

export function EpisodesGrid({ episodes, onEpisodeClick }: EpisodesGridProps) {
  const [expanded, setExpanded] = useState(false)

  const visibleEpisodes = expanded ? episodes : episodes.slice(0, INITIAL_VISIBLE)

  return (
    <div>
      <div className="grid grid-cols-6 gap-2">
        {visibleEpisodes.map((ep) => (
          <button
            key={ep.episodeNo}
            type="button"
            onClick={() => onEpisodeClick?.(ep.episodeNo)}
            className={cn(
              "aspect-square bg-white/5 hover:bg-white/10 rounded flex items-center justify-center relative text-gray-400 hover:text-white transition-colors",
              ep.isCurrent && "text-[#00A1D6] font-bold",
            )}
          >
            {ep.isCurrent ? (
              <Play className="h-4 w-4 fill-current" />
            ) : (
              <span className="text-sm">{ep.episodeNo}</span>
            )}
            {ep.badge === "VIP" && (
              <span className="absolute top-1 right-1 text-[9px] text-[#e0a863] font-medium">
                VIP
              </span>
            )}
            {ep.badge === "限免" && (
              <span className="absolute top-1 right-1 text-[9px] text-gray-500 scale-90">
                限免
              </span>
            )}
          </button>
        ))}
      </div>

      {episodes.length > INITIAL_VISIBLE && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="w-full mt-3 py-2 bg-white/5 hover:bg-white/10 text-sm text-gray-400 hover:text-white rounded transition-colors flex items-center justify-center gap-1"
        >
          {expanded ? "收起" : "查看全部"}
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
          />
        </button>
      )}
    </div>
  )
}
