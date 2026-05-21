import type { VideoCardItem } from "@/features/home/types"

export type Episode = {
  id: string
  title: string
  episodeNo: number
  duration?: number
  playUrl: string
  playType: "mp4" | "hls"
}

export type WatchPageData = {
  video: {
    id: string
    title: string
    description?: string
    coverUrl: string
  }
  currentEpisode: Episode
  episodes: Episode[]
  relatedVideos: VideoCardItem[]
  progress?: {
    seconds: number
    duration: number
  }
}
