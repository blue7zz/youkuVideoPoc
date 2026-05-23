export type ShortDramaCategory =
  | "watched"
  | "hot"
  | "recommended"
  | "hot-rank"
  | "new-rank"
  | "urban"
  | "ancient"
  | "sweet"
  | "time-travel"
  | "rich"
  | "rebirth"
  | "marriage-first"
  | "identity-reverse"
  | "revenge"

export type ShortDramaItem = {
  id: string
  title: string
  posterUrl: string
  videoUrl: string
  playType: "mp4" | "hls"
  tags: string[]
  hook: string
  episodeCount: number
  currentEpisode: number
  likes: number
  comments: number
  badge?: "HOT"
  categories: ShortDramaCategory[]
}

export type ShortDramaFeedData = {
  items: ShortDramaItem[]
  total: number
}

export type ShortDramaCategoryTab = {
  id: ShortDramaCategory
  label: string
}
