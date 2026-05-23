"use client"

import { useEffect } from "react"
import { consumeRestoreAfter404 } from "@/lib/navigation/restore-after-404"

/**
 * (site) 布局挂载时若刚从 404 返回，刷新页面以恢复客户端事件。
 */
export function SiteRestoreAfter404() {
  useEffect(() => {
    if (consumeRestoreAfter404()) {
      window.location.reload()
    }
  }, [])

  return null
}
