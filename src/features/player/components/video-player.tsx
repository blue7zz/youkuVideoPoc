"use client"

import { useEffect, useRef } from "react"
import DPlayer from "dplayer"
import { usePlayerStore } from "@/features/player/stores/player-store"
import type { Episode } from "@/features/watch/types"

type VideoPlayerProps = {
  episode: Episode
  poster?: string
  onProgress?: (seconds: number, duration: number) => void
  onEnded?: () => void
  /** 预置弹幕数据：{ text, time, color } */
  danmakuPool?: { text: string; time: number; color?: string }[]
  autoPlay?: boolean
}

/** 弹幕数据项（扩展类型，含运行时顺序） */
type TimedDanmaku = { text: string; time: number; color: string; type: string }

/**
 * VideoPlayer — 核心播放器组件（DPlayer 原生弹幕）
 *
 * DPlayer 内置 Canvas 弹幕引擎 + 原生输入栏 + 颜色选择器。
 * 弹幕开关通过 Zustand 控制 dp.danmaku.opacity()。
 *
 * 弹幕按时序调度：dp.danmaku.draw() 不接收 time 参数（文档确认），
 * 因此通过监听 timeupdate 事件，在视频播放到对应时间点时逐一绘制弹幕。
 * poolRef 持有已排序的弹幕池，cursorRef 记录下一个待绘制的索引。
 */
export function VideoPlayer({
  episode,
  poster,
  onProgress,
  onEnded,
  danmakuPool,
  autoPlay = false,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const dpRef = useRef<DPlayer | null>(null)

  const isMuted = usePlayerStore((s) => s.isMuted)
  const volume = usePlayerStore((s) => s.volume)
  const danmakuEnabled = usePlayerStore((s) => s.danmakuEnabled)

  // 弹幕运行时状态：排序后的弹幕池 + 游标
  const poolRef = useRef<TimedDanmaku[]>([])
  const cursorRef = useRef(0)

  // ======== 初始化 DPlayer ========
  useEffect(() => {
    if (!containerRef.current) return

    if (dpRef.current) {
      dpRef.current.destroy()
      dpRef.current = null
    }

    poolRef.current = (danmakuPool ?? [])
      .map((item) => ({
        text: item.text,
        time: item.time,
        color: item.color ?? "#fff",
        type: "right" as const,
      }))
      .sort((a, b) => a.time - b.time)
    cursorRef.current = 0

    const dp = new DPlayer({
      container: containerRef.current,
      autoplay: autoPlay,
      video: {
        url: episode.playUrl,
        type: episode.playType === "hls" ? "hls" : "normal",
        pic: poster,
      },
      danmaku: { id: episode.id, api: "/api/danmaku" },
      contextmenu: [],
    })

    dpRef.current = dp

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(dp as any).on("timeupdate", () => {
      onProgress?.(dp.video.currentTime, dp.video.duration)

      // 按时序调度弹幕：dp.danmaku.draw() 不支持 time，手动匹配
      if (!danmakuEnabled) return
      const pool = poolRef.current
      let cursor = cursorRef.current
      const now = dp.video.currentTime

      while (cursor < pool.length && pool[cursor].time <= now) {
        const item = pool[cursor]
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(dp.danmaku.draw as any)({
          text: item.text,
          color: item.color,
          type: item.type,
        })
        cursor++
      }
      cursorRef.current = cursor
    })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(dp as any).on("ended", () => onEnded?.())

    return () => {
      dp.destroy()
      dpRef.current = null
    }
  }, [episode.playUrl, episode.playType, poster, autoPlay])

  // ======== 同步音量/静音 ========
  useEffect(() => {
    const dp = dpRef.current
    if (!dp) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(dp as any).volume(isMuted ? 0 : volume)
  }, [isMuted, volume])

  // ======== 弹幕开关 ========
  useEffect(() => {
    const dp = dpRef.current
    if (!dp || !dp.danmaku) return
    dp.danmaku.opacity(danmakuEnabled ? 1 : 0)
  }, [danmakuEnabled])

  return (
    <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  )
}
