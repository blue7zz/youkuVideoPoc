"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { consumeRestoreAfter404 } from "@/lib/navigation/restore-after-404"

/**
 * 404 → 浏览器返回后，从 bfcache 恢复的页面可能导致客户端事件失效（如登录无反应）。
 * 访问过 404 后返回时做一次整页刷新；其余 bfcache 恢复仅 router.refresh()。
 */
export function BfcacheRefresh() {
  const router = useRouter()

  useEffect(() => {
    const reloadIfReturnedFrom404 = () => {
      if (
        consumeRestoreAfter404() &&
        !document.querySelector("[data-not-found-page]")
      ) {
        window.location.reload()
        return true
      }
      return false
    }

    const onPageShow = (event: PageTransitionEvent) => {
      if (reloadIfReturnedFrom404()) return
      if (event.persisted) {
        router.refresh()
      }
    }

    const onPopState = () => {
      queueMicrotask(reloadIfReturnedFrom404)
    }

    window.addEventListener("pageshow", onPageShow)
    window.addEventListener("popstate", onPopState)
    return () => {
      window.removeEventListener("pageshow", onPageShow)
      window.removeEventListener("popstate", onPopState)
    }
  }, [router])

  return null
}
