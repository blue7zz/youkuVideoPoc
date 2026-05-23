import type { FilterPageData, FilterState } from "@/features/filter/types"
import { filterPageDataSchema } from "@/features/filter/schemas/filter-schema"
import { filterMockVideos } from "@/mocks/filter"
import { apiRequest } from "@/lib/http/request"
import { API_ENDPOINTS } from "@/lib/constants"

const MOCK_DELAY_MS = 200

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 获取筛选页视频列表
 */
export async function getFilterVideos(
  filters: FilterState,
): Promise<FilterPageData> {
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
    await delay(MOCK_DELAY_MS)
    const items = filterMockVideos(filters)
    const data = { items, total: items.length }
    return filterPageDataSchema.parse(data)
  }

  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })

  const query = params.toString()
  const endpoint = query
    ? `${API_ENDPOINTS.filterVideos}?${query}`
    : API_ENDPOINTS.filterVideos

  const data = await apiRequest<FilterPageData>(endpoint)
  return filterPageDataSchema.parse(data)
}
