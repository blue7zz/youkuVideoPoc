"use client"

import { useEffect, useState, type RefObject } from "react"
import { usePathname } from "next/navigation"

export const HERO_TRANSPARENT_UNTIL_SELECTOR = "[data-header-transparent-until]"

const DEFAULT_HEADER_HEIGHT = 80

export type HeroImmersiveState = {
  /** 首页 Hero 首屏：顶栏/侧栏透明渐变叠在 Hero 上 */
  isImmersive: boolean
  /** 已滚过 Hero 或无 Hero 区域：顶栏/侧栏实色背景 */
  isPastHero: boolean
}

/**
 * 根据 Hero 区域（data-header-transparent-until）与滚动位置，
 * 驱动顶栏、侧栏的沉浸式 / 实色两种视觉状态。
 */
export { HEADER_IMMERSIVE_GRADIENT } from "./layout-gradients"

export function useHeroImmersive(
  headerRef?: RefObject<HTMLElement | null>,
): HeroImmersiveState {
  const pathname = usePathname()
  const [isPastHero, setIsPastHero] = useState(pathname !== "/")

  useEffect(() => {
    let frameId = 0

    const update = () => {
      frameId = 0

      const heroEl = document.querySelector<HTMLElement>(
        HERO_TRANSPARENT_UNTIL_SELECTOR,
      )

      if (!heroEl) {
        setIsPastHero(true)
        return
      }

      const headerHeight =
        headerRef?.current?.offsetHeight ?? DEFAULT_HEADER_HEIGHT
      const heroBottom = heroEl.getBoundingClientRect().bottom
      setIsPastHero(heroBottom <= headerHeight)
    }

    const requestUpdate = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(update)
    }

    requestUpdate()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate)

    return () => {
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [pathname, headerRef])

  return {
    isImmersive: !isPastHero,
    isPastHero,
  }
}
