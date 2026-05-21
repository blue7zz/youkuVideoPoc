"use client"

import { usePathname } from "next/navigation"
import { SiteSidebar } from "./site-sidebar"

/**
 * SiteSidebarWrapper - 客户端包装组件
 *
 * 使用 usePathname() 读取当前路径，推导出当前激活的频道 slug，
 * 并传递给服务端渲染的 SiteSidebar 组件。
 *
 * 激活规则：
 * - 根路径 "/" → currentSlug=""（首页激活）
 * - /channel/[slug] → currentSlug 为对应的 slug
 * - 其他路径 → 不传 currentSlug（默认激活首页）
 */
export function SiteSidebarWrapper() {
  const pathname = usePathname()

  const currentSlug = pathname.startsWith("/channel/")
    ? pathname.slice("/channel/".length)
    : pathname === "/"
      ? ""
      : undefined

  return <SiteSidebar currentSlug={currentSlug} />
}
