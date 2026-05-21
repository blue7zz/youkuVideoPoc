export type AdminVideo = {
  id: string
  title: string
  description?: string
  coverUrl: string
  category?: string
  tags?: string[]
  status: "draft" | "published" | "archived"
  createdAt: string
  updatedAt: string
}

export type AdminBanner = {
  id: string
  title: string
  description?: string
  imageUrl: string
  href: string
  videoId?: string
  order: number
  isActive: boolean
}

export type AdminSection = {
  id: string
  title: string
  slug: string
  layout: "grid" | "row" | "rank" | "large-card"
  videoIds: string[]
  order: number
  isActive: boolean
}
