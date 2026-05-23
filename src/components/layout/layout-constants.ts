/** 原 w-56 = 14rem，缩小 1/3 后为 2/3 宽度 */
export const SITE_SIDEBAR_WIDTH = "9.333rem"

/** Tailwind 任意值 class（宽度需字面量供 JIT 扫描） */
export const SITE_SIDEBAR_WIDTH_CLASS = {
  w: "w-[9.333rem]",
  pl: "pl-[9.333rem]",
  lgPl: "lg:pl-[9.333rem]",
  lgLeft: "lg:left-[9.333rem]",
} as const
