"use client"

import { useCallback } from "react"

/**
 * usePlayerProgress — 播放进度上报 hook
 *
 * 在合适的时机（如每 5 秒或暂停时）上报当前播放进度到服务端。
 * Mock 模式下仅 console.log，生产环境通过 API 上报。
 */
export function usePlayerProgress() {
  const report = useCallback((seconds: number, duration: number) => {
    if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
      console.log(`[播放进度] ${Math.round(seconds)}s / ${Math.round(duration)}s`)
      return
    }
    // TODO: 生产环境通过 API 上报
  }, [])

  return { report }
}
