import { z } from "zod"

const shortDramaCategorySchema = z.enum([
  "watched",
  "hot",
  "recommended",
  "hot-rank",
  "new-rank",
  "urban",
  "ancient",
  "sweet",
  "time-travel",
  "rich",
  "rebirth",
  "marriage-first",
  "identity-reverse",
  "revenge",
])

export const shortDramaItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  posterUrl: z.string(),
  videoUrl: z.string(),
  playType: z.enum(["mp4", "hls"]),
  tags: z.array(z.string()),
  hook: z.string(),
  episodeCount: z.number(),
  currentEpisode: z.number(),
  likes: z.number(),
  comments: z.number(),
  badge: z.literal("HOT").optional(),
  categories: z.array(shortDramaCategorySchema),
})

export const shortDramaFeedSchema = z.object({
  items: z.array(shortDramaItemSchema),
  total: z.number(),
})
