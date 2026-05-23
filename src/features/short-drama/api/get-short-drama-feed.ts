import type { ShortDramaFeedData } from "@/features/short-drama/types"
import { shortDramaFeedSchema } from "@/features/short-drama/schemas/short-drama-item"
import { mockShortDramaFeed } from "@/mocks/short-drama"
import { apiRequest } from "@/lib/http/request"

/**
 * 获取短剧竖屏 Feed 列表
 */
export async function getShortDramaFeed(): Promise<ShortDramaFeedData> {
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
    return mockShortDramaFeed()
  }

  try {
    const data = await apiRequest<ShortDramaFeedData>(
      "/channels/short-drama/feed",
    )
    return shortDramaFeedSchema.parse(data)
  } catch {
    return mockShortDramaFeed()
  }
}
