export type VideoCardItem = {
  id: string
  title: string
  coverUrl: string
  href: string
  subtitle?: string
  badge?: "VIP" | "独播" | "首播" | "热播" | "限免" | "更新"
  score?: number
  updateText?: string
  category?: string
}

export type BannerItem = {
  id: string
  title: string
  description?: string
  imageUrl: string
  href: string
  videoId?: string
}

export type HomeSection = {
  id: string
  title: string
  slug: string
  layout: "grid" | "row" | "rank" | "large-card"
  items: VideoCardItem[]
}

/** ============================================================
 *  Hero 区域缩略图条目 —— 横版卡片，标题覆盖在图片上
 *  ============================================================ */
export type ThumbnailItem = {
  id: string
  title: string
  coverUrl: string
  href: string
  badge?: VideoCardItem["badge"]
}

/** Hero 区域角标配置：标签文字 + 配色变体 */
export type HeroBadge = {
  label: string
  variant: "vip" | "exclusive" | "premiere" | "hot" | "free" | "update"
}

/** ============================================================
 *  Hero 区域数据 —— 首页顶部的电影级大图区域
 *  包含：背景图、标题（带可选彩色强调字）、角标行、简介、
 *       播放/追按钮、下方缩略图条
 *  ============================================================ */
export type HeroBannerData = {
  /** 全宽背景图 */
  imageUrl: string
  /** 主标题（不含强调字） */
  title: string
  /** 标题中需要高亮的文字（如数字"2"），用橙色突出显示 */
  titleAccent?: string
  /** 标题下方的角标行 */
  badges: HeroBadge[]
  /** 剧集简介（2行以内） */
  description: string
  /** 播放按钮跳转链接 */
  playHref: string
  /** 追剧按钮跳转链接（可选） */
  followHref?: string
  /** 下方缩略图条数据 */
  thumbnails: ThumbnailItem[]
}

export type HomePageData = {
  banners: BannerItem[]
  sections: HomeSection[]
  rankings?: VideoCardItem[]
  continueWatching?: VideoCardItem[]
  /** 首页 Hero 区域数据（可选，不传则不渲染 HeroBanner） */
  hero?: HeroBannerData
}

/** ============================================================
 *  追剧分组 —— 服务端返回的横向滚动分组数据
 *  每组包含名称、slug、当前页数据及分页信息
 *  ============================================================ */
export type FollowSection = {
  /** 分组名称，如"猜你在追"、"热播推荐" */
  name: string
  /** 分组 slug，用于"查看全部"链接 */
  slug: string
  /** 当前页的视频卡片数据 */
  items: VideoCardItem[]
  /** 当前页码（1-based） */
  page: number
  /** 总页数 */
  totalPages: number
  /** 是否还有下一页 */
  hasMore: boolean
}
