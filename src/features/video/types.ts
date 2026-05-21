import type { VideoCardItem } from "@/features/home/types"
import type { Episode } from "@/features/watch/types"

export type VideoDetail = {
  id: string
  title: string
  description?: string
  coverUrl: string
  category?: string
  tags?: string[]
  score?: number
  episodes: Episode[]
  relatedVideos: VideoCardItem[]
}

export type VideoDetailPageData = {
  video: VideoDetail
}
