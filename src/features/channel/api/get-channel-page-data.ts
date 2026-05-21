import type { ChannelPageData } from "@/features/channel/types"
import { mockChannelPageData } from "@/mocks/channels"
import { apiRequest } from "@/lib/http/request"
import { API_ENDPOINTS } from "@/lib/constants"

/**
 * 获取频道页数据（频道信息 + 视频列表）
 *
 * @param slug - 频道 slug，如 "drama"、"movie" 等
 * @returns ChannelPageData（频道信息与视频列表），如果 slug 无效可能返回 null
 */
export async function getChannelPageData(
  slug: string,
): Promise<ChannelPageData | null> {
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
    return mockChannelPageData(slug)
  }

  return apiRequest<ChannelPageData>(API_ENDPOINTS.channelVideos(slug))
}
