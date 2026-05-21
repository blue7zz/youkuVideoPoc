"use client"

import { Plus, Download, Share2, ThumbsUp } from "lucide-react"

export function ActionButtons() {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
        aria-label="添加到列表"
      >
        <Plus className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
        aria-label="下载"
      >
        <Download className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
        aria-label="分享"
      >
        <Share2 className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
        aria-label="点赞"
      >
        <ThumbsUp className="h-5 w-5" />
      </button>
    </div>
  )
}
