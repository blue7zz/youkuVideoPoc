"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { usePlayerStore } from "@/features/player/stores/player-store"
import type { DanmakuItem } from "@/mocks/watch"

/** 弹幕颜色池：随机选取使弹幕更自然 */
const DANMAKU_COLORS = ["#ffffff", "#00d4aa", "#ffdd57", "#ff6a00", "#66ccff", "#ff99cc"]

type DanmakuLayerProps = {
  /** 弹幕数据池 */
  pool: DanmakuItem[]
  /** 当前视频播放时间（秒），用于匹配弹幕时间点 */
  currentTime: number
  /** 容器 className */
  className?: string
}

/** 运行中的弹幕：在 DanmakuItem 基础上附加运行时属性 */
type RunningDanmaku = DanmakuItem & {
  /** 每个弹幕的唯一运行 ID（支持同时间点重复发送） */
  runId: string
  /** 弹幕顶部 Y 位置（px） */
  top: number
  /** 弹幕动画持续时间（秒），越长越慢 */
  duration: number
  /** CSS 动画名称 */
  animationName: string
}

let runIdCounter = 0

/**
 * DanmakuLayer — CSS 弹幕叠加层
 *
 * 纯 CSS 动画实现弹幕效果，无 Canvas 绘制，与 React 渲染模型天然兼容。
 * 弹幕从右到左水平滚动，随机垂直位置和速度。
 *
 * 弹幕发送逻辑：
 * - 监听 currentTime 变化，匹配 pool 中 time <= currentTime 的弹幕
 * - 每条弹幕仅发送一次
 * - 随机分配 Y 位置（避开重叠）、滚动速度（6-12秒）
 * - 弹幕动画结束后自动回收 DOM 节点
 */
export function DanmakuLayer({ pool, currentTime, className }: DanmakuLayerProps) {
  const danmakuEnabled = usePlayerStore((s) => s.danmakuEnabled)
  const [running, setRunning] = useState<RunningDanmaku[]>([])

  // 已发送弹幕的 ID 集合，防止重复
  const sentRef = useRef<Set<string>>(new Set())

  /** 发送一条弹幕 */
  const sendDanmaku = useCallback((item: DanmakuItem) => {
    if (sentRef.current.has(item.id)) return
    sentRef.current.add(item.id)

    const runId = `${item.id}-${++runIdCounter}`
    const top = Math.random() * 75 + 5 // 5%-80% 范围
    const duration = 6 + Math.random() * 6 // 6-12秒
    const animationName = `dm-scroll-${Date.now()}-${runIdCounter}`

    const running: RunningDanmaku = {
      ...item,
      runId,
      top,
      duration,
      animationName,
    }

    setRunning((prev) => [...prev, running])

    // 动画结束后移除该弹幕 DOM
    setTimeout(() => {
      setRunning((prev) => prev.filter((r) => r.runId !== runId))
    }, duration * 1000 + 500)
  }, [])

  /** 匹配新弹幕 */
  useEffect(() => {
    if (!danmakuEnabled) return

    const newItems = pool.filter(
      (item) => item.time <= currentTime && !sentRef.current.has(item.id),
    )

    // 按时间排序，同时间点最多发 3 条
    const toSend = newItems.sort((a, b) => a.time - b.time).slice(0, 3)
    toSend.forEach(sendDanmaku)
  }, [currentTime, pool, danmakuEnabled, sendDanmaku])

  if (!danmakuEnabled) return null

  return (
    <div
      className={className}
      aria-hidden="true"
    >
      {/* 为每条弹幕生成独立的 @keyframes */}
      <style>
        {running.map((r) => `
          @keyframes ${r.animationName} {
            from { transform: translateX(100vw); }
            to { transform: translateX(-100%); }
          }
        `).join("\n")}
      </style>

      {running.map((r) => {
        const color = r.color ?? DANMAKU_COLORS[Math.abs(r.text.length) % DANMAKU_COLORS.length]

        return (
          <div
            key={r.runId}
            className="absolute whitespace-nowrap pointer-events-none select-none"
            style={{
              top: `${r.top}%`,
              color,
              animation: `${r.animationName} ${r.duration}s linear forwards`,
              textShadow: "1px 1px 2px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.6)",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            {r.text}
          </div>
        )
      })}
    </div>
  )
}
