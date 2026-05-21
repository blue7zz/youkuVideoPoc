"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, ChevronDown, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import type { DiscussionItem } from "@/features/watch/types"

type DiscussionPanelProps = {
  discussions: DiscussionItem[]
}

function AvatarPlaceholder() {
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 shrink-0" />
  )
}

export function DiscussionPanel({ discussions }: DiscussionPanelProps) {
  const [sort, setSort] = useState<"hot" | "latest">("hot")

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-1">
        <div className="w-8 h-8 rounded-full bg-white/10 shrink-0 flex items-center justify-center">
          <svg className="h-4 w-4 text-gray-400" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 2C5.8 2 4 3.8 4 6C4 8.2 5.8 10 8 10C10.2 10 12 8.2 12 6C12 3.8 10.2 2 8 2ZM3 12C3 10.9 3.9 10 5 10H11C12.1 10 13 10.9 13 12V13C13 13.6 12.6 14 12 14H4C3.4 14 3 13.6 3 13V12Z" />
          </svg>
        </div>
        <span className="flex-1 text-sm text-gray-500">登录后可发布~</span>
        <button
          type="button"
          className="bg-[#00A1D6] hover:bg-[#008BB8] text-white text-sm px-4 py-1.5 rounded-lg transition-colors shrink-0"
        >
          登录
        </button>
      </div>

      <div className="flex gap-4 text-sm font-medium border-b border-white/5 pb-2">
        <button
          type="button"
          onClick={() => setSort("hot")}
          className={cn(
            "transition-colors",
            sort === "hot" ? "text-white" : "text-gray-500 hover:text-gray-300",
          )}
        >
          热门
        </button>
        <button
          type="button"
          onClick={() => setSort("latest")}
          className={cn(
            "transition-colors",
            sort === "latest" ? "text-white" : "text-gray-500 hover:text-gray-300",
          )}
        >
          最新
        </button>
      </div>

      <div className="space-y-6">
        {discussions.map((item) => (
          <div key={item.id} className="flex gap-3">
            {item.authorAvatar ? (
              <Image
                src={item.authorAvatar}
                alt={item.authorName}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full shrink-0 object-cover"
              />
            ) : (
              <AvatarPlaceholder />
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-sm font-medium text-white">
                  {item.authorName}
                </span>
                {item.vipLevel != null && item.vipLevel > 0 && (
                  <span className="bg-[#3e3423] text-[#e0a863] text-[10px] px-1 rounded border border-[#52442b] leading-none py-px">
                    💎{item.vipLevel}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-2">
                {item.content}
              </p>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-gray-300 transition-colors"
                >
                  <Heart className="h-3.5 w-3.5" />
                  {item.likeCount > 0 ? item.likeCount : ""}
                </button>

                <button
                  type="button"
                  className="hover:text-gray-300 transition-colors"
                >
                  回复
                </button>

                <span>{item.timestamp}·{item.location}</span>

                <button
                  type="button"
                  className="hover:text-gray-300 transition-colors ml-auto"
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
              </div>

              {item.replyCount > 0 && (
                <button
                  type="button"
                  className="inline-flex items-center gap-1 mt-2 text-xs text-[#00A1D6] hover:text-[#00bbf0] transition-colors"
                >
                  展开{item.replyCount}条回复
                  <ChevronDown className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
