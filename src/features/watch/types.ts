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
  detail?: WatchDetail
  actors?: WatchActor[]
  episodeList?: EpisodeItem[]
  discussions?: DiscussionItem[]
  recommendations?: VideoCardItem[]
}

/** 播放页视频详情（右侧面板） */
export type WatchDetail = {
  title: string
  /** 热度值 */
  heat: number
  /** 排行榜标签，如"电视剧热度榜·TOP1" */
  rankLabel: string
  /** 类型标签 */
  genres: string[]
  /** 主演名单 */
  cast: string
  /** 完整简介 */
  synopsis: string
  /** 总集数 */
  totalEpisodes: number
}

/** 演员 */
export type WatchActor = {
  name: string
  avatarUrl: string
}

/** 讨论评论 */
export type DiscussionItem = {
  id: string
  authorName: string
  authorAvatar: string
  vipLevel?: number
  content: string
  likeCount: number
  replyCount: number
  timestamp: string
  location: string
}

/** 选集条目 */
export type EpisodeItem = {
  episodeNo: number
  badge?: "VIP" | "限免"
  isCurrent: boolean
}
