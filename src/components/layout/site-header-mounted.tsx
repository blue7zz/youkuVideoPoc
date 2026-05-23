"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { SiteHeader } from "@/components/layout/site-header"

/**
 * 路由变化时 remount 顶栏，避免 404 → 浏览器返回后 bfcache 恢复的 DOM 与 React 事件脱节。
 */
export function SiteHeaderMounted() {
  const pathname = usePathname()
  const [mountKey, setMountKey] = useState(0)

  useEffect(() => {
    setMountKey((k) => k + 1)
  }, [pathname])

  return <SiteHeader key={mountKey} />
}
