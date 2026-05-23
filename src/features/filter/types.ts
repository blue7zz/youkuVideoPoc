/** 筛选维度 key，与 URL filter 参数一致 */
export type FilterParamKey =
  | "type"
  | "area"
  | "genre"
  | "year"
  | "paid"
  | "status"
  | "production"
  | "sort"

export type FilterState = Partial<Record<FilterParamKey, string>>

export type FilterOption = {
  title: string
  filterType: FilterParamKey
  value: string
  isLabel?: boolean
}

export type FilterTypeRow = {
  label: string
  filterType: "type"
  options: Array<{
    title: string
    filterType: "type"
    value: string
  }>
}

export type FilterDimensionRow = FilterOption[]

export type FilterMark = "独播" | "VIP"

export type FilterVideoItem = {
  id: string
  title: string
  href: string
  coverUrl: string
  mark?: FilterMark
  tags: string[]
}

export type FilterPageData = {
  items: FilterVideoItem[]
  total: number
}

export const SEARCH_ITEM_MIN = 4

export const DEFAULT_FILTER_STATE: FilterState = {
  type: "电视剧",
  area: "",
  genre: "",
  year: "",
  paid: "",
  status: "",
  production: "",
  sort: "最热",
}
