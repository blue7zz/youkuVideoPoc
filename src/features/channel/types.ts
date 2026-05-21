import type { VideoCardItem } from "@/features/home/types"

export type Channel = {
  id: string
  slug: string
  name: string
  description?: string
  coverUrl?: string
}

export type ChannelPageData = {
  channel: Channel
  videos: VideoCardItem[]
  total: number
}
