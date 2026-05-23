import { z } from "zod"

export const filterVideoItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  href: z.string(),
  coverUrl: z.string(),
  mark: z.enum(["独播", "VIP"]).optional(),
  tags: z.array(z.string()),
})

export const filterPageDataSchema = z.object({
  items: z.array(filterVideoItemSchema),
  total: z.number(),
})

export type FilterPageDataDto = z.infer<typeof filterPageDataSchema>
