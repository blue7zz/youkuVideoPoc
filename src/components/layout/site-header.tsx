"use client"

import Link from "next/link"
import { useRef, type ComponentType, type CSSProperties } from "react"
import {
  Clock,
  Diamond,
  Monitor,
  Search,
  SlidersHorizontal,
  UserCircle,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { HEADER_IMMERSIVE_GRADIENT } from "@/components/layout/layout-gradients"
import { SITE_SIDEBAR_WIDTH_CLASS } from "@/components/layout/layout-constants"
import { useHeroImmersive } from "@/components/layout/use-hero-immersive"
import { useLoginDialogStore } from "@/features/user/stores/login-dialog-store"

/** 顶部导航栏属性 */
export type SiteHeaderProps = {
  /** 自定义类名 */
  className?: string
}

/**
 * SiteHeader - 网站顶部导航栏
 *
 * 客户端组件。需要监听滚动位置，在首页 Hero 区域上方保持透明，
 * 滚过 Hero 后切换为与内容区一致的实色顶栏（无边框）。
 */
export function SiteHeader({ className }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null)
  const { isImmersive, isPastHero } = useHeroImmersive(headerRef)
  const openLogin = useLoginDialogStore((s) => s.open)

  const immersiveStyle = isImmersive
    ? ({
        ["--header-grad" as string]: HEADER_IMMERSIVE_GRADIENT,
      } as CSSProperties)
    : undefined

  return (
    <header
      ref={headerRef}
      style={immersiveStyle}
      className={cn(
        "fixed left-0 right-0 top-0 z-40",
        SITE_SIDEBAR_WIDTH_CLASS.lgLeft,
        "h-20 overflow-hidden px-4 transition-[background-color,box-shadow,backdrop-filter] duration-300 md:px-8",
        "before:pointer-events-none before:absolute before:inset-0 before:transition-opacity before:duration-300",
        isImmersive &&
          "border-b border-transparent bg-transparent before:opacity-100 before:[background-image:var(--header-grad)]",
        isPastHero &&
          "border-b border-transparent bg-[#0f0f13]/95 backdrop-blur-md before:opacity-0",
        "flex items-center justify-between",
        "text-white",
        className,
      )}
    >
      {/* ========== 左侧：搜索框，复刻 Stitch 中“飞驰人生3”的胶囊输入框 ========== */}
      <div className="relative z-10 w-52 lg:w-72 ml-auto">
        <input
          type="text"
          className="h-10 w-full rounded-full border border-white/10 bg-neutral-500/25 py-2 pl-4 pr-10 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl placeholder:text-gray-300 outline-none transition-all focus:border-white/30 focus:bg-neutral-500/30 focus:ring-2 focus:ring-white/20"
          placeholder="飞驰人生3"
          readOnly
        />
        <button
          type="button"
          aria-label="搜索"
          className="absolute right-2.5 top-1/2 rounded-full p-1 text-gray-400 transition-colors hover:text-[#ff6a00] -translate-y-1/2"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {/* ========== 右侧：会员、筛选、历史、客户端、登录入口 ========== */}
      <nav className="relative z-10 ml-4 flex shrink-0 items-center gap-4 text-sm md:ml-8 md:gap-6">
        <Link
          href="/vip"
          className="hidden items-center gap-2 rounded-full border border-white/10 bg-neutral-500/25 px-5 py-2 font-bold text-[#f2d38f] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all hover:bg-neutral-500/30 sm:flex"
        >
          <Diamond className="h-4 w-4 text-[#ffb24a]" />
          <span>会员特惠</span>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <HeaderTool href="/filter" icon={SlidersHorizontal} label="筛选" />
          <HeaderTool href="/history" icon={Clock} label="历史" />
          <HeaderTool icon={Monitor} label="客户端" />
        </div>

        <button
          type="button"
          onClick={openLogin}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-neutral-500/25 px-4 py-2 font-medium text-gray-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-all hover:bg-neutral-500/30"
        >
          <UserCircle className="h-5 w-5" />
          <span>登录</span>
        </button>
      </nav>
    </header>
  )
}

type HeaderToolProps = {
  icon: ComponentType<{ className?: string }>
  label: string
  href?: string
}

function HeaderTool({ icon: Icon, label, href }: HeaderToolProps) {
  const className =
    "flex flex-col items-center justify-center text-gray-300 transition-colors hover:text-white"

  const content = (
    <>
      <Icon className="h-5 w-5" />
      <span className="mt-0.5 text-[10px] leading-none">{label}</span>
    </>
  )

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" className={className}>
      {content}
    </button>
  )
}
