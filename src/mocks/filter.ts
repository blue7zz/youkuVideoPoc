import type { FilterState, FilterVideoItem } from "@/features/filter/types"

const POSTER = "/images/poster-placeholder.svg"

const MOCK_TITLES = [
  "藏海传",
  "长安的荔枝",
  "庆余年 第二季",
  "玫瑰的故事",
  "墨雨云间",
  "繁花",
  "与凤行",
  "南来北往",
  "追风者",
  "烈焰",
  "哈尔滨一九四四",
  "城中之城",
  "惜花芷",
  "手术直播间",
]

export const MOCK_FILTER_VIDEOS: FilterVideoItem[] = MOCK_TITLES.map(
  (title, index) => ({
    id: `filter-${index + 1}`,
    title,
    href: `/video/filter-${index + 1}`,
    coverUrl: POSTER,
    mark: index % 2 === 0 ? "独播" : "VIP",
    tags:
      index % 3 === 0
        ? [`更新至${30 + index}集`, "热度榜TOP1"]
        : [`${30 + index}集全`],
  }),
)

/** 复刻参考 HTML loadVideos 的 Mock 筛选逻辑 */
export function filterMockVideos(state: FilterState): FilterVideoItem[] {
  let list = [...MOCK_FILTER_VIDEOS]

  if (state.genre) {
    list = list.filter((_, i) => i % 2 === 0)
  }
  if (state.area === "美国") {
    list = list.slice(0, 4)
  }
  if (state.paid === "VIP") {
    list = list.filter((v) => v.mark === "VIP")
  }
  if (state.status === "已完结") {
    list = list.filter((v) => (v.tags[0] ?? "").includes("全"))
  }

  return list
}
