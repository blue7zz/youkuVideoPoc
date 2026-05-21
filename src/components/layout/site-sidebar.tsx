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

/** 侧边栏导航属性 */
export type SiteSidebarProps = {
  /** 当前激活的频道标识（对应频道 slug），用于高亮当前项 */
  currentSlug?: string
  /** 自定义类名 */
  className?: string
}

/**
 * 频道导航条目 —— 复刻 Stitch 首页稿中的首屏频道列表
 *
 * 每项包含：
 * - slug：频道路由标识，首页使用空字符串。
 * - label：侧边栏展示文案。
 * - icon：使用 lucide-react 替代 Stitch HTML 中的 Material Icons。
 * - tone：用于会员中心的金色特殊样式。
 */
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

/**
 * SiteSidebar - 网站左侧导航栏
 *
 * 服务端组件。在大屏（lg 及以上）显示为固定宽度侧边栏，
 * 小屏隐藏（由父布局通过 CSS 控制）。
 *
 * 激活逻辑：
 * - 无 currentSlug 时，默认激活"首页"（slug 为空字符串）
 * - 有 currentSlug 时，匹配对应频道高亮
 */
export function SiteSidebar({ currentSlug, className }: SiteSidebarProps) {
  /** 确定当前激活的 slug：传入值优先，否则为空字符串（首页） */
  const activeSlug = currentSlug ?? ""

  return (
    <aside
      className={cn(
        // 固定在左侧，宽度 224px，对应 Stitch 设计稿中的 w-56。
        "fixed left-0 top-0 z-50 hidden h-screen w-56 shrink-0 lg:flex",
        // 半透明深色毛玻璃侧栏，比纯黑更接近生成稿的层次。
        "flex-col overflow-y-auto border-r border-gray-800 bg-[#141419]/80 backdrop-blur-md",
        className,
      )}
    >
      {/* ========== 品牌区：渐变圆形播放图标 + 中文站点名 ========== */}
      <div className="flex h-20 shrink-0 items-center px-6 pt-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff0080] to-[#ff8c00]">
            <Play className="h-4 w-4 fill-white text-white" />
          </span>
          <span className="text-xl font-bold text-white">优酷</span>
        </Link>
      </div>

      {/* ========== 频道导航：间距、圆角和激活态按 Stitch 首屏还原 ========== */}
      <nav className="flex flex-1 flex-col gap-1 px-3 py-6">
        {CHANNELS.map(({ slug, label, icon: Icon, tone = "default" }) => {
          const isActive = slug === activeSlug

          return (
            <div key={slug || "home"}>
              <Link
                href={slug ? `/channel/${slug}` : "/"}
                className={cn(
                  "group flex items-center gap-4 rounded-xl px-3 py-3 text-sm transition-all",
                  isActive && "bg-white/10 font-medium text-white",
                  !isActive &&
                    tone === "default" &&
                    "text-gray-400 hover:bg-white/5 hover:text-gray-200",
                  !isActive &&
                    tone === "vip" &&
                    "text-[#f0d4a1] hover:bg-white/5 hover:text-[#ffe0a8]",
                )}
              >
                {/* 图标在 hover 时微缩放，保留 Stitch 稿的轻动效感。 */}
                <Icon className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
                <span className="font-medium">{label}</span>
              </Link>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
