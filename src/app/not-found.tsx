"use client"

import Link from "next/link"
import { useEffect } from "react"
import { markRestoreAfter404 } from "@/lib/navigation/restore-after-404"

export default function NotFound() {
  useEffect(() => {
    markRestoreAfter404()
  }, [])

  return (
    <div
      data-not-found-page
      className="flex min-h-screen flex-col items-center justify-center bg-[#0f0f13] px-6 text-center text-white"
    >
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-gray-400">页面不存在</p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-white/20 px-6 py-2 text-sm text-gray-200 transition-colors hover:bg-white/10"
      >
        返回首页
      </Link>
    </div>
  )
}
