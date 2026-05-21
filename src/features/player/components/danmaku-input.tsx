"use client"

import { useState, useRef } from "react"
import { Send, Eye, EyeOff } from "lucide-react"
import { usePlayerStore } from "@/features/player/stores/player-store"

type DanmakuInputProps = {
  /** 发送弹幕回调 */
  onSend: (text: string, color: string) => void
  className?: string
}

/** 可选弹幕颜色 */
const COLORS = [
  { hex: "#ffffff", label: "白" },
  { hex: "#ff6a00", label: "橙" },
  { hex: "#ffdd57", label: "金" },
  { hex: "#00d4aa", label: "绿" },
  { hex: "#66ccff", label: "蓝" },
  { hex: "#ff99cc", label: "粉" },
]

    /**
 * DanmakuInput — 弹幕发送输入栏
 *
 * 位于播放器底部，包含颜色选择器、输入框、弹幕开关、发送按钮。
 * 回车或点击发送按钮即可发送弹幕，发送后自动清空输入框。
 */
export function DanmakuInput({ onSend, className }: DanmakuInputProps) {
  const [text, setText] = useState("")
  const [color, setColor] = useState(COLORS[0].hex)
  const inputRef = useRef<HTMLInputElement>(null)
  const danmakuEnabled = usePlayerStore((s) => s.danmakuEnabled)
  const toggleDanmaku = usePlayerStore((s) => s.toggleDanmaku)

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed, color)
    setText("")
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={className}>
      <div className="flex items-center gap-2 px-3 py-2 bg-black/60 backdrop-blur-sm">
        {/* 颜色选择器 */}
        <div className="flex items-center gap-1 shrink-0">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setColor(c.hex)}
              className={`
                relative flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white/80
                ${color === c.hex ? "ring-1 ring-white/60 scale-110" : "hover:scale-105"}
                transition-all
              `}
              style={{ backgroundColor: c.hex }}
              aria-label={`选择颜色 ${c.label}`}
              title={c.label}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* 输入框 */}
        <div className="relative flex-1 min-w-0">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="发个弹幕呗~"
            maxLength={40}
            className="w-full h-8 rounded-full bg-white/10 px-3 pr-2 text-sm text-white placeholder:text-gray-400 border-0 outline-none transition-colors focus:bg-white/15"
          />
          {/* 字符计数 */}
          {text.length > 0 && (
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 pointer-events-none">
              {text.length}/40
            </span>
          )}
        </div>

        {/* 发送按钮 */}
        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim()}
          className="flex items-center justify-center h-8 w-8 rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-30 shrink-0"
          aria-label="发送弹幕"
        >
          <Send className="h-3.5 w-3.5" />
        </button>

        {/* 弹幕开关 */}
        <button
          type="button"
          onClick={toggleDanmaku}
          className="flex items-center justify-center h-8 w-8 rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 shrink-0"
          aria-label={danmakuEnabled ? "关闭弹幕" : "开启弹幕"}
        >
          {danmakuEnabled ? (
            <Eye className="h-3.5 w-3.5" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  )
}
