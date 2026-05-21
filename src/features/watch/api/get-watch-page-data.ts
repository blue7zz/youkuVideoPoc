import type { WatchPageData } from "@/features/watch/types"
import { mockWatchPageFull } from "@/mocks/watch"
import { apiRequest } from "@/lib/http/request"
import { API_ENDPOINTS } from "@/lib/constants"

/**
 * 获取播放页数据（视频信息、当前剧集、集数列表、相关推荐）
 *
 * @param episodeId - 剧集 ID
 * @returns WatchPageData
 */
export async function getWatchPageData(
  episodeId: string,
): Promise<WatchPageData> {
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
    // Mock 模式下忽略 episodeId，统一返回模拟数据
    return mockWatchPageFull
  }

  return apiRequest<WatchPageData>(API_ENDPOINTS.watch(episodeId))
}
