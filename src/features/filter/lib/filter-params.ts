import {
  DEFAULT_FILTER_STATE,
  type FilterParamKey,
  type FilterState,
} from "@/features/filter/types"

const FILTER_KEYS: FilterParamKey[] = [
  "type",
  "area",
  "genre",
  "year",
  "paid",
  "status",
  "production",
  "sort",
]

/** 解析 ?filter=type_电视剧&area_内地 */
export function parseFilterQuery(raw: string | null | undefined): FilterState {
  const state: FilterState = { ...DEFAULT_FILTER_STATE }
  const value = raw?.trim()
  if (!value) return state

  value.split("&").forEach((part) => {
    const idx = part.indexOf("_")
    if (idx <= 0) return
    const key = part.slice(0, idx) as FilterParamKey
    if (!FILTER_KEYS.includes(key)) return
    state[key] = decodeURIComponent(part.slice(idx + 1))
  })

  if (!state.type) state.type = DEFAULT_FILTER_STATE.type
  if (!state.sort) state.sort = DEFAULT_FILTER_STATE.sort

  return state
}

/** 序列化为 filter 查询串 */
export function serializeFilterState(state: FilterState): string {
  const parts: string[] = []

  FILTER_KEYS.forEach((key) => {
    const val = state[key] ?? ""
    if (key === "type" && val) {
      parts.push(`type_${encodeURIComponent(val)}`)
      return
    }
    if (key === "sort" && val) {
      parts.push(`sort_${encodeURIComponent(val)}`)
      return
    }
    if (val) {
      parts.push(`${key}_${encodeURIComponent(val)}`)
    }
  })

  if (!parts.some((p) => p.startsWith("type_"))) {
    parts.unshift(`type_${encodeURIComponent(state.type ?? "电视剧")}`)
  }

  return parts.length ? parts.join("&") : `type_${encodeURIComponent("电视剧")}`
}

/** 顶栏摘要：电视剧 · 全部 · 言情 · … */
export function buildFilterSummary(state: FilterState): string {
  const parts: string[] = [state.type || "电视剧"]

  const dimensionLabels: Array<{ key: FilterParamKey; label: string }> = [
    { key: "area", label: "地区" },
    { key: "genre", label: "类型" },
    { key: "year", label: "年份" },
    { key: "paid", label: "资费" },
    { key: "status", label: "状态" },
    { key: "production", label: "出品" },
  ]

  dimensionLabels.forEach(({ key }) => {
    const val = state[key]
    parts.push(val ? val : "全部")
  })

  parts.push(state.sort || "最热")
  return parts.join(" · ")
}
