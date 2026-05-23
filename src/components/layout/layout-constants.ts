/** 站点主背景色（首页、侧栏、短剧等内容区统一） */
export const SITE_PAGE_BG_CLASS = "bg-[#0f0f13]" as const

/** 主内容区可用高度（扣除固定顶栏 h-20 / pt-20） */
export const SITE_CONTENT_HEIGHT_CLASS =
  "h-[calc(100vh-5rem)] max-h-[calc(100vh-5rem)]" as const

/** 短剧播放舞台内边距（垂直略大、水平尽量小以便播放器撑满宽度） */
export const SHORT_DRAMA_STAGE_PADDING_CLASS =
  "px-2 py-3 md:px-3 md:py-4" as const

/** 原 w-56 = 14rem，缩小 1/3 后为 2/3 宽度 */
export const SITE_SIDEBAR_WIDTH = "9.333rem"

/** Tailwind 任意值 class（宽度需字面量供 JIT 扫描） */
export const SITE_SIDEBAR_WIDTH_CLASS = {
  w: "w-[9.333rem]",
  pl: "pl-[9.333rem]",
  lgPl: "lg:pl-[9.333rem]",
  lgLeft: "lg:left-[9.333rem]",
} as const
