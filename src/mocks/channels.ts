import type { HomeSection } from "@/features/home/types"
import type { ChannelPageData } from "@/features/channel/types"
import { mockScoreFromSeed } from "@/lib/utils/mock-score"

/**
 * 频道页 Mock 数据 —— 按 slug 提供不同的频道内容
 * 使用与首页共享的占位图路径
 */
const POSTER = "/images/poster-placeholder.svg"
const LANDSCAPE = "/images/landscape-placeholder.svg"

/** 频道名称与描述的素材库 */
const CHANNEL_META: Record<string, { name: string; description?: string }> = {
  drama: { name: "电视剧", description: "热门电视剧全集" },
  anime: { name: "动漫", description: "二次元动漫精选" },
  movie: { name: "电影", description: "大片电影在线观看" },
  variety: { name: "综艺", description: "爆笑综艺合集" },
  "short-drama": { name: "短剧", description: "精彩短剧连连看" },
  kids: { name: "少儿", description: "少儿启蒙动画" },
  vip: { name: "会员中心", description: "VIP专享内容" },
  documentary: { name: "纪录片", description: "高品质纪录片" },
  sports: { name: "体育", description: "体育赛事直播与回放" },
  culture: { name: "人文", description: "人文历史深度内容" },
  live: { name: "直播", description: "精彩直播不间断" },
  gaming: { name: "游戏", description: "游戏攻略与实况" },
  learning: { name: "乐学", description: "知识学习乐园" },
  news: { name: "新知", description: "前沿科技与新知" },
  "new-release": { name: "新片", description: "最新上线影片" },
  webgame: { name: "页游中心", description: "页游畅玩中心" },
  health: { name: "健康", description: "健康养生知识" },
  charity: { name: "公益", description: "公益正能量" },
  accessibility: { name: "无障碍", description: "无障碍观影" },
}

/** 生成指定数量的视频卡片 Mock 数据 */
function generateVideoItems(count: number): HomeSection["items"] {
  const titles = [
    "星辰大海", "古剑奇谭传", "都市夜话", "极限挑战",
    "寻味顺德", "老广的味道", "声生不息", "天赐的声音",
  ]
  const badges = ["VIP", "独播", "首播", "热播"] as const

  return Array.from({ length: count }, (_, i) => ({
    id: `ch-v-${i + 1}`,
    title: `${titles[i % titles.length]} ${i + 1}`,
    coverUrl: i % 3 === 0 ? LANDSCAPE : POSTER,
    href: `/video/v${i + 100}`,
    subtitle: `更新至${Math.floor(i / 2) + 1}集`,
    badge: badges[i % badges.length],
    score: mockScoreFromSeed(`ch-v-${i + 1}`, 7, 2.5),
  }))
}

/** 按 slug 获取频道页 Mock 数据 */
export function mockChannelPageData(slug: string): ChannelPageData | null {
  const meta = CHANNEL_META[slug]
  if (!meta) return null

  return {
    channel: {
      id: `ch-${slug}`,
      slug,
      name: meta.name,
      description: meta.description,
    },
    videos: generateVideoItems(24),
    total: 24,
  }
}
