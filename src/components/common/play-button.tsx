"use client"

import { Play } from "lucide-react"
import { cn } from "@/lib/utils/cn"

type PlayButtonProps = {
  href: string
  className?: string
}

export function PlayButton({ href, className }: PlayButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
      className={cn(
        "flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-3 text-lg font-bold text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] backdrop-blur-md transition-all hover:bg-white/20",
        className,
      )}
    >
      <Play className="h-5 w-5 fill-white" />
      播放
    </button>
  )
}
