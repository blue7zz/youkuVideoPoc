import type { VideoCardItem } from "@/features/home/types"

export type SearchParams = {
  q: string
  page?: number
  pageSize?: number
  sort?: "relevance" | "newest" | "score"
}

export type SearchPageData = {
  results: VideoCardItem[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
