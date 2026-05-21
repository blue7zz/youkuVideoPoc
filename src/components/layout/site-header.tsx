"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type ComponentType } from "react"
import { usePathname } from "next/navigation"
import {
  Clock,
  Diamond,
  Monitor,
  Search,
  SlidersHorizontal,
  UserCircle,
} from "lucide-react"
import { cn } from "@/lib/utils/cn"

const HERO_TRANSPARENT_UNTIL_SELECTOR = "[data-header-transparent-until]"

/** 顶部导航栏属性 */
export type SiteHeaderProps = {
  /** 自定义类名 */
  className?: string
}

/**
 * SiteHeader - 网站顶部导航栏
 *
 * 客户端组件。需要监听滚动位置，在首页 Hero 区域上方保持透明，
 * 滚过 Hero 后切换为黑色顶栏。
 *
 * 包含：
 * - 左侧：站点 Logo 及名称
 * - 中间：搜索框占位（小屏隐藏，暂为 readOnly）
 * - 右侧：VIP 入口、观看历史、登录入口
 */
export function SiteHeader({ className }: SiteHeaderProps) {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const [isDark, setIsDark] = useState(pathname !== "/")

  useEffect(() => {
    let frameId = 0

    const updateHeaderState = () => {
      frameId = 0

      const transparentUntilElement = document.querySelector<HTMLElement>(
        HERO_TRANSPARENT_UNTIL_SELECTOR,
      )

      if (!transparentUntilElement) {
        setIsDark(true)
        return
      }

      const headerHeight = headerRef.current?.offsetHeight ?? 80
      const heroBottom = transparentUntilElement.getBoundingClientRect().bottom

      setIsDark(heroBottom <= headerHeight)
    }

    const requestUpdate = () => {
      if (frameId) {
        return
      }

      frameId = window.requestAnimationFrame(updateHeaderState)
    }

    requestUpdate()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate)

    return () => {
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)

      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [pathname])

  return (
    <header
      ref={headerRef}
      className={cn(
        // 顶栏保持在视口顶部，配合侧边栏形成 Stitch 稿中的“左侧固定 + 右侧内容”结构。
        "fixed left-0 right-0 top-0 z-40 lg:left-56",
        // 顶栏本身不铺实色、不加分割线；仅叠一层透明灰色渐变，让顶部图片继续透出。
        "h-20 overflow-hidden px-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 md:px-8",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(to_bottom,rgba(18,18,18,0.36)_0%,rgba(86,86,90,0.18)_58%,rgba(160,160,160,0.06)_100%)] before:transition-opacity before:duration-300",
        isDark
          ? "border-b border-white/10 bg-[#0b0b0f]/95 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md before:opacity-0"
          : "border-b border-transparent bg-transparent before:opacity-100",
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
        {/* 会员特惠按钮：金色渐变与 Stitch 稿保持一致，用于突出商业入口。 */}
        <Link
          href="/vip"
          className="hidden items-center gap-2 rounded-full border border-white/10 bg-neutral-500/25 px-5 py-2 font-bold text-[#f2d38f] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all hover:bg-neutral-500/30 sm:flex"
        >
          <Diamond className="h-4 w-4 text-[#ffb24a]" />
          <span>会员特惠</span>
        </Link>

        {/* Stitch 中的三个纵向小入口，桌面端显示文字，小屏只保留登录避免拥挤。 */}
        <div className="hidden items-center gap-4 md:flex">
          <HeaderTool icon={SlidersHorizontal} label="筛选" />
          <HeaderTool href="/history" icon={Clock} label="历史" />
          <HeaderTool icon={Monitor} label="客户端" />
        </div>

        {/* 登录按钮：浅色玻璃底，与右上角账号入口位置一致。 */}
        <Link
          href="/auth/login"
          className="flex items-center gap-2 rounded-full border border-white/10 bg-neutral-500/25 px-4 py-2 font-medium text-gray-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-all hover:bg-neutral-500/30"
        >
          <UserCircle className="h-5 w-5" />
          <span>登录</span>
        </Link>
      </nav>
    </header>
  )
}

type HeaderToolProps = {
  /** 入口图标，使用 lucide-react 替代 Stitch HTML 中的 Material Icons。 */
  icon: ComponentType<{ className?: string }>
  /** 入口文字，保持与设计稿一致。 */
  label: string
  /** 可选跳转地址；没有地址时渲染为 button，后续可接入真实动作。 */
  href?: string
}

/**
 * 顶栏小工具入口
 *
 * 统一渲染“图标在上、文字在下”的结构，便于保持三个入口的间距、
 * 字号和 hover 反馈一致。
 */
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
