import Link from "next/link"

type RelatedVideosProps = {
  title?: string
  href?: string
}

export function RelatedVideos({
  title = "大唐荣耀：第 10 集",
  href = "#",
}: RelatedVideosProps) {
  return (
    <div>
      <h3 className="text-base font-medium mb-3 text-white">周边视频</h3>
      <Link href={href} className="flex gap-3 group">
        <div className="w-32 shrink-0 aspect-video rounded overflow-hidden bg-white/5 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
          <span className="absolute bottom-1 right-1 text-[10px] text-white bg-black/60 px-1 py-0.5 rounded">
            01:34
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 group-hover:text-[#00A1D6] line-clamp-2 transition-colors">
            {title}
          </p>
        </div>
      </Link>
    </div>
  )
}
