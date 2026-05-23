import type { ShortDramaFeedData, ShortDramaItem } from "@/features/short-drama/types"

const DEMO_VIDEO = "/images/short-drama/demo-vertical.mp4"
const POSTER_1 = "/images/short-drama/poster-default.jpg"
const POSTER_2 = "/images/short-drama/poster-2.jpg"

const ITEMS: ShortDramaItem[] = [
  {
    id: "sd-1",
    title: "退婚宴上掉马甲，白月光悔不当初",
    posterUrl: POSTER_1,
    videoUrl: DEMO_VIDEO,
    playType: "mp4",
    tags: ["身份反转", "都市"],
    hook: "身份落差上演打脸虐渣",
    episodeCount: 45,
    currentEpisode: 1,
    likes: 1088,
    comments: 61,
    badge: "HOT",
    categories: ["hot", "urban", "identity-reverse"],
  },
  {
    id: "sd-2",
    title: "重生后我成了豪门真千金",
    posterUrl: POSTER_2,
    videoUrl: DEMO_VIDEO,
    playType: "mp4",
    tags: ["重生", "豪门"],
    hook: "逆袭归来手撕绿茶",
    episodeCount: 60,
    currentEpisode: 1,
    likes: 2341,
    comments: 128,
    categories: ["hot", "rebirth", "rich"],
  },
  {
    id: "sd-3",
    title: "先婚后爱：总裁的隐婚甜妻",
    posterUrl: POSTER_1,
    videoUrl: DEMO_VIDEO,
    playType: "mp4",
    tags: ["甜宠", "先婚后爱"],
    hook: "契约婚姻变真爱",
    episodeCount: 38,
    currentEpisode: 1,
    likes: 876,
    comments: 42,
    categories: ["recommended", "sweet", "marriage-first"],
  },
]

export function mockShortDramaFeed(): ShortDramaFeedData {
  return {
    items: ITEMS,
    total: ITEMS.length,
  }
}
