"use client"

import { usePathname } from "next/navigation"
import { SiteSidebar } from "./site-sidebar"

export function SiteSidebarWrapper() {
  const pathname = usePathname()

  const currentSlug: string | undefined = pathname.startsWith("/channel/")
    ? pathname.slice("/channel/".length)
    : pathname === "/"
      ? ""
      : undefined

  return <SiteSidebar currentSlug={currentSlug} />
}
