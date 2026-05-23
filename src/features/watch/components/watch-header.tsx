"use client"

import Link from "next/link"
import { Search } from "lucide-react"
import { useLoginDialogStore } from "@/features/user/stores/login-dialog-store"

export function WatchHeader() {
  const openLogin = useLoginDialogStore((s) => s.open)
  return (
    <header className="sticky top-0 w-full z-50 bg-[rgba(18,18,18,0.85)] backdrop-blur-[20px] px-6 py-3 border-b border-white/5 shadow-md flex items-center justify-between">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label="优酷首页">
          <svg className="h-7 w-auto" viewBox="0 0 104 30" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5 15C14.5 23.0081 8.00813 29.5 0 29.5V0.5C8.00813 0.5 14.5 6.99187 14.5 15Z" fill="#00A1D6" />
            <path d="M15 15C15 6.99187 21.4919 0.5 29.5 0.5V29.5C21.4919 29.5 15 23.0081 15 15Z" fill="#FF5E00" />
            <path d="M40 8H44V23H40V8ZM47 16H60V19H47V16ZM47 11H60V14H47V11ZM63 8H67V23H63V8ZM74 8H78V23H74V8ZM81 16H94V19H81V16ZM81 11H94V14H81V11ZM97 8H101V23H97V8Z" fill="white" />
            <text fill="white" fontFamily="sans-serif" fontSize="22" fontWeight="bold" x="36" y="24">优酷</text>
          </svg>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
          <Link href="/" className="text-white relative after:absolute after:bottom-[-16px] after:left-1/2 after:-translate-x-1/2 after:w-4 after:h-[2px] after:bg-[#00a1d6] after:rounded-full">
            首页
          </Link>
          <Link href="#" className="text-white/70 hover:text-white transition-colors">电视剧</Link>
          <Link href="#" className="text-white/70 hover:text-white transition-colors">动漫</Link>
          <Link href="#" className="text-white/70 hover:text-white transition-colors">电影</Link>
          <div className="relative group cursor-pointer flex items-center gap-1 text-white/70 hover:text-white transition-colors">
            <span>分类</span>
            <svg className="w-4 h-4 fill-current opacity-70 group-hover:opacity-100 transition-transform group-hover:rotate-180" viewBox="0 0 20 20">
              <path clipRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" fillRule="evenodd" />
            </svg>
          </div>
        </nav>
      </div>

      {/* Middle: Search */}
      <div className="flex-1 max-w-xl mx-8 hidden lg:block">
        <div className="relative">
          <input
            type="text"
            className="w-full bg-white/10 hover:bg-white/[0.15] focus:bg-white/20 border border-transparent focus:border-white/20 rounded-full py-2 pl-6 pr-12 text-sm text-white placeholder:text-gray-400 focus:outline-none transition-all duration-300"
            placeholder="凡人修仙传"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors" aria-label="搜索">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 shrink-0">
        <button className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-[#ffe4b5] to-[#d4af37] text-gray-900 px-4 py-1.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
          <svg className="w-4 h-4 fill-current text-orange-600" viewBox="0 0 24 24"><path d="M12 2l-8 5v10l8 5 8-5V7l-8-5zm0 15l-5-3.1V8.1L12 5l5 3.1v5.8L12 17z" /></svg>
          会员特惠
        </button>

        <button className="hidden sm:flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-white transition-colors w-12 group" aria-label="历史">
          <svg className="w-6 h-6 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <span className="text-[10px] leading-none opacity-80">历史</span>
        </button>

        <button className="hidden sm:flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-white transition-colors w-12 group" aria-label="客户端">
          <svg className="w-6 h-6 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <span className="text-[10px] leading-none opacity-80">客户端</span>
        </button>

        <button
          type="button"
          onClick={openLogin}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors border border-white/10 ml-2"
        >
          <div className="w-6 h-6 rounded-full bg-gray-500 overflow-hidden flex items-center justify-center shrink-0 border border-white/20">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path clipRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" fillRule="evenodd" />
            </svg>
          </div>
          登录
        </button>
      </div>
    </header>
  )
}
