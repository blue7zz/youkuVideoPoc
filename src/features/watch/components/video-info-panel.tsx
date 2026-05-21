import type { WatchDetail } from "@/features/watch/types"

type VideoInfoPanelProps = {
  detail: WatchDetail
}

function HeatIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 14 14" fill="currentColor">
      <path d="M7 0C7 0 3 5 3 8.5C3 11.5 4.8 14 7 14C9.2 14 11 11.5 11 8.5C11 5 7 0 7 0Z" />
    </svg>
  )
}

export function VideoInfoPanel({ detail }: VideoInfoPanelProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <h2 className="text-2xl font-bold text-white">{detail.title}</h2>
        <span className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded cursor-pointer hover:bg-white/10 transition-colors">
          简介 ›
        </span>
      </div>

      <div className="flex items-center flex-wrap gap-2 text-xs">
        <span className="inline-flex items-center gap-1 text-[#ff4a4a]">
          <HeatIcon />
          {detail.heat}
        </span>

        <span className="bg-[#2b2216] text-[#e0a863] px-1.5 py-0.5 rounded text-xs">
          {detail.rankLabel}
        </span>

        {detail.genres.map((genre) => (
          <span key={genre} className="text-gray-400">
            {genre}
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
        {detail.synopsis}
      </p>
    </div>
  )
}
