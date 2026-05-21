import { create } from "zustand"

/** ============================================================
 *  播放器 UI 偏好 Store（Zustand）
 *  持久化用户对播放器的界面偏好设置
 *  ============================================================ */

type PlayerStore = {
  /** 是否静音 */
  isMuted: boolean
  /** 音量（0-1） */
  volume: number
  /** 是否开启弹幕 */
  danmakuEnabled: boolean
}

type PlayerActions = {
  toggleMute: () => void
  setVolume: (v: number) => void
  toggleDanmaku: () => void
  setDanmakuEnabled: (enabled: boolean) => void
}

export const usePlayerStore = create<PlayerStore & PlayerActions>((set) => ({
  isMuted: false,
  volume: 0.8,
  danmakuEnabled: true,

  toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
  setVolume: (v: number) => set({ volume: Math.max(0, Math.min(1, v)) }),
  toggleDanmaku: () => set((s) => ({ danmakuEnabled: !s.danmakuEnabled })),
  setDanmakuEnabled: (enabled: boolean) => set({ danmakuEnabled: enabled }),
}))
