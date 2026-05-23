import type { FilterDimensionRow, FilterTypeRow } from "@/features/filter/types"

export const FILTER_TYPE_ROW: FilterTypeRow = {
  label: "全部分类",
  filterType: "type",
  options: [
    { title: "电视剧", filterType: "type", value: "电视剧" },
    { title: "电影", filterType: "type", value: "电影" },
    { title: "综艺", filterType: "type", value: "综艺" },
    { title: "动漫", filterType: "type", value: "动漫" },
    { title: "纪录片", filterType: "type", value: "纪录片" },
    { title: "少儿", filterType: "type", value: "少儿" },
  ],
}

export const FILTER_DIMENSION_ROWS: FilterDimensionRow[] = [
  [
    { title: "地区", filterType: "area", value: "", isLabel: true },
    { title: "全部", filterType: "area", value: "" },
    { title: "内地", filterType: "area", value: "内地" },
    { title: "中国香港", filterType: "area", value: "中国香港" },
    { title: "中国台湾", filterType: "area", value: "中国台湾" },
    { title: "美国", filterType: "area", value: "美国" },
    { title: "韩国", filterType: "area", value: "韩国" },
    { title: "日本", filterType: "area", value: "日本" },
    { title: "泰国", filterType: "area", value: "泰国" },
    { title: "英国", filterType: "area", value: "英国" },
  ],
  [
    { title: "类型", filterType: "genre", value: "", isLabel: true },
    { title: "全部", filterType: "genre", value: "" },
    { title: "言情", filterType: "genre", value: "言情" },
    { title: "古装", filterType: "genre", value: "古装" },
    { title: "都市", filterType: "genre", value: "都市" },
    { title: "悬疑", filterType: "genre", value: "悬疑" },
    { title: "喜剧", filterType: "genre", value: "喜剧" },
    { title: "武侠", filterType: "genre", value: "武侠" },
    { title: "科幻", filterType: "genre", value: "科幻" },
    { title: "历史", filterType: "genre", value: "历史" },
  ],
  [
    { title: "年份", filterType: "year", value: "", isLabel: true },
    { title: "全部", filterType: "year", value: "" },
    { title: "2026", filterType: "year", value: "2026" },
    { title: "2025", filterType: "year", value: "2025" },
    { title: "2024", filterType: "year", value: "2024" },
    { title: "2023", filterType: "year", value: "2023" },
    { title: "2022", filterType: "year", value: "2022" },
    { title: "2021", filterType: "year", value: "2021" },
    { title: "更早", filterType: "year", value: "更早" },
  ],
  [
    { title: "资费", filterType: "paid", value: "", isLabel: true },
    { title: "全部", filterType: "paid", value: "" },
    { title: "免费", filterType: "paid", value: "免费" },
    { title: "VIP", filterType: "paid", value: "VIP" },
    { title: "付费", filterType: "paid", value: "付费" },
  ],
  [
    { title: "状态", filterType: "status", value: "", isLabel: true },
    { title: "全部", filterType: "status", value: "" },
    { title: "更新中", filterType: "status", value: "更新中" },
    { title: "已完结", filterType: "status", value: "已完结" },
  ],
  [
    { title: "出品", filterType: "production", value: "", isLabel: true },
    { title: "全部", filterType: "production", value: "" },
    { title: "平台出品", filterType: "production", value: "平台出品" },
    { title: "联合出品", filterType: "production", value: "联合出品" },
  ],
  [
    { title: "排序", filterType: "sort", value: "最热", isLabel: true },
    { title: "最热", filterType: "sort", value: "最热" },
    { title: "最新", filterType: "sort", value: "最新" },
    { title: "好评", filterType: "sort", value: "好评" },
    { title: "高分", filterType: "sort", value: "高分" },
  ],
]
