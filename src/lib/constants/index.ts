export const SITE_NAME = "VideoMVP"

export const DEFAULT_PAGE_SIZE = 20

export const IMAGE_RATIOS = {
  poster: "aspect-[3/4]",
  landscape: "aspect-video",
  banner: "aspect-[16/5]",
  avatar: "aspect-square",
} as const

export const PLAYER_DEFAULTS = {
  volume: 0.8,
  muted: false,
  theaterMode: false,
} as const

export const API_ENDPOINTS = {
  home: "/home",
  channels: "/channels",
  channelVideos: (slug: string) => `/channels/${slug}/videos`,
  videoDetail: (id: string) => `/videos/${id}`,
  watch: (episodeId: string) => `/episodes/${episodeId}/watch`,
  search: "/search",
  filterVideos: "/videos/filter",
  login: "/auth/login",
  me: "/me",
  history: "/me/history",
  favorites: "/me/favorites",
  favoriteVideo: (videoId: string) => `/me/favorites/${videoId}`,
  adminVideos: "/admin/videos",
  adminVideo: (id: string) => `/admin/videos/${id}`,
  adminBanners: "/admin/banners",
  adminBanner: (id: string) => `/admin/banners/${id}`,
  adminSections: "/admin/sections",
  adminSection: (id: string) => `/admin/sections/${id}`,
} as const
