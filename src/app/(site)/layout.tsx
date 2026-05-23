/**
 * (site) 路由组布局
 *
 * 适用范围：首页、频道页、视频详情页、搜索页、排行榜等所有用户可见页面
 * 与 /watch 路由的布局分离 — watch 页面需要全屏播放器布局
 *
 * 布局结构：
 * ┌──────────────────────────────────────┐
 * │  SiteHeader (固定顶部，dark)           │
 * ├───────┬──────────────────────────────┤
 * │       │                              │
 * │ Side  │  Main Content (light bg)     │
 * │ bar   │  {children}                  │
 * │(dark) │                              │
 * │       │                              │
 * └───────┴──────────────────────────────┘
 *
 * 侧边栏在 lg+ 屏幕显示，小屏隐藏。
 * 切换路由时侧边栏保持不动（Next.js 布局持久化），右侧内容区域随路由更新。
 */
import { SiteHeaderMounted } from "@/components/layout/site-header-mounted"
import { SiteRestoreAfter404 } from "@/components/layout/site-restore-after-404"
import { SITE_SIDEBAR_WIDTH_CLASS } from "@/components/layout/layout-constants"
import { SiteSidebarWrapper } from "@/components/layout/site-sidebar-wrapper"
import { cn } from "@/lib/utils/cn"

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-white">
      <SiteRestoreAfter404 />
      <SiteHeaderMounted />
      <SiteSidebarWrapper />

      {/*
       * 页面主内容区：
       * - 大屏时为固定侧边栏预留空间（9.333rem，原 w-56 的 2/3）。
       * - 小屏隐藏侧边栏，内容自然占满宽度，保证首页仍然可访问。
       * - 背景色沿用 Stitch 的深色沉浸式底色，避免页面切换时出现白底闪烁。
       */}
      <main className={cn("min-w-0 pt-20", SITE_SIDEBAR_WIDTH_CLASS.lgPl)}>
        {children}
      </main>
    </div>
  )
}
