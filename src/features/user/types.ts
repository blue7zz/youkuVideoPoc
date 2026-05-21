import type { VideoCardItem } from "@/features/home/types"

export type UserProfile = {
  id: string
  nickname: string
  avatar?: string
}

export type FavoriteItem = {
  videoId: string
  video: VideoCardItem
  addedAt: string
}

export type HistoryItem = {
  videoId: string
  video: VideoCardItem
  episodeId: string
  episodeTitle: string
  progress: number
  watchedAt: string
}

export type FavoritesPageData = {
  items: FavoriteItem[]
  total: number
}

export type HistoryPageData = {
  items: HistoryItem[]
  total: number
}
