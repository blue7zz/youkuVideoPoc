"use client"

import { ChevronDown } from "lucide-react"
import type { WatchActor } from "@/features/watch/types"

type ActorFilterBarProps = {
  actors: WatchActor[]
}

export function ActorFilterBar({ actors }: ActorFilterBarProps) {
  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-4 whitespace-nowrap">
      <button
        type="button"
        className="px-6 py-2 rounded-full bg-white/5 text-white hover:bg-white/10 font-medium text-sm transition-colors"
      >
        为你推荐
      </button>

      {actors.map((actor) => (
        <button
          key={actor.name}
          type="button"
          className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/5 text-sm text-gray-400 hover:text-white transition-colors shrink-0"
        >
          {actor.avatarUrl ? (
            <img
              src={actor.avatarUrl}
              alt={actor.name}
              className="w-6 h-6 rounded-full object-cover"
            />
          ) : (
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-gray-400">
              {actor.name[0]}
            </div>
          )}
          <span>{actor.name}</span>
        </button>
      ))}

      <button
        type="button"
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        aria-label="展开更多筛选"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  )
}
