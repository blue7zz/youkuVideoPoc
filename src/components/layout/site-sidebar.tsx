import Link from "next/link"
import type { ComponentType } from "react"
import {
  Baby,
  Clapperboard,
  Crown,
  Film,
  Gamepad2,
  Home,
  Sparkles,
  Tv,
  Play,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { SITE_SIDEBAR_WIDTH_CLASS } from "@/components/layout/layout-constants"

/** 侧边栏导航属性 */
export type SiteSidebarProps = {
  /** 当前激活的频道 slug；`""` 为首页；`undefined` 表示无选中（如筛选页） */
  currentSlug?: string
  /** 自定义类名 */
  className?: string
}

const CHANNELS: {
  slug: string
  label: string
  icon: ComponentType<{ className?: string }>
  tone?: "default" | "vip"
}[] = [
  { slug: "", label: "首页", icon: Home },
  { slug: "drama", label: "电视剧", icon: Tv },
  { slug: "movie", label: "电影", icon: Film },
  { slug: "anime", label: "动漫", icon: Gamepad2 },
  { slug: "variety", label: "综艺", icon: Clapperboard },
  { slug: "short-drama", label: "短剧", icon: Sparkles },
  { slug: "kids", label: "少儿", icon: Baby },
  { slug: "vip", label: "会员中心", icon: Crown, tone: "vip" },
]

export function SiteSidebar({ currentSlug, className }: SiteSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-50 hidden h-screen shrink-0 lg:flex",
        SITE_SIDEBAR_WIDTH_CLASS.w,
        "flex-col overflow-y-auto bg-[#0f0f13]",
        className,
      )}
    >
      <div className="flex h-20 shrink-0 items-center px-4 pt-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff0080] to-[#ff8c00]">
            <Play className="h-4 w-4 fill-white text-white" />
          </span>
          <span className="text-lg font-bold text-white">优酷</span>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-2 py-6">
        {CHANNELS.map(({ slug, label, icon: Icon, tone = "default" }) => {
          const isActive =
            currentSlug !== undefined && slug === currentSlug

          return (
            <div key={slug || "home"}>
              <Link
                href={slug ? `/channel/${slug}` : "/"}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm transition-all",
                  isActive && "font-medium text-white",
                  !isActive &&
                    tone === "default" &&
                    "text-gray-400 hover:bg-white/5 hover:text-gray-200",
                  !isActive &&
                    tone === "vip" &&
                    "text-[#f0d4a1] hover:bg-white/5 hover:text-[#ffe0a8]",
                )}
              >
                <Icon className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
                <span className="font-medium leading-tight">{label}</span>
              </Link>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
