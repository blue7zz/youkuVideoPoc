"use client"

import { useEffect, type ReactNode } from "react"
import { ChevronDown, MessageCircle, Users, X } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { useLoginDialogStore } from "@/features/user/stores/login-dialog-store"

/**
 * 登录弹窗 — 复刻 Stitch「优酷视频 - 首页 (登录弹窗复刻)」
 * 挂载于根布局，首页与播放页共用；z-index 高于顶栏与播放器。
 */
export function LoginDialog() {
  const isOpen = useLoginDialogStore((s) => s.isOpen)
  const close = useLoginDialogStore((s) => s.close)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, close])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-dialog-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="关闭登录弹窗"
        onClick={close}
      />

      <div
        className={cn(
          "relative flex h-[500px] w-full max-w-4xl overflow-hidden rounded-xl bg-[#2b2c34] text-white shadow-2xl",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gray-400 transition-colors hover:text-white"
          aria-label="关闭"
        >
          <X className="h-4 w-4" />
        </button>

        {/* 左侧品牌区 */}
        <div
          className="relative hidden w-2/5 flex-col items-center justify-center overflow-hidden p-8 md:flex"
          style={{
            background: "linear-gradient(135deg, #e66400 0%, #00b2ff 100%)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 mix-blend-screen">
            <div className="absolute -left-[10%] -top-[20%] h-[120%] w-[120%] rounded-full bg-[#ff7a00] opacity-80 blur-[80px]" />
            <div className="absolute right-0 top-[20%] h-[150%] w-[80%] rotate-45 rounded-full bg-[#00b2ff] opacity-90 blur-[60px]" />
          </div>
          <div className="relative z-10 flex flex-col items-center text-center text-white">
            <svg
              className="mb-2 inline-block"
              fill="currentColor"
              height="64"
              viewBox="0 0 24 24"
              width="64"
              aria-hidden
            >
              <path
                d="M8 5v14l11-7z"
                stroke="white"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <h2
              id="login-dialog-title"
              className="mt-2 text-3xl font-bold tracking-widest"
            >
              优酷
            </h2>
            <p className="mt-6 text-sm font-medium tracking-widest opacity-90">
              为 好 内 容 全 力 以 赴
            </p>
          </div>
        </div>

        {/* 右侧表单区 */}
        <div className="relative flex w-full flex-col justify-center p-8 md:w-3/5">
          <div className="mb-10 flex items-center justify-between px-4">
            <button
              type="button"
              className="text-base text-gray-400 transition-colors hover:text-white"
            >
              扫码登录
            </button>
            <div className="relative flex flex-col items-center">
              <span className="text-lg font-medium text-[#00b2ff]">短信登录</span>
              <div className="absolute -bottom-2 h-0.5 w-6 rounded-full bg-[#00b2ff]" />
            </div>
            <button
              type="button"
              className="text-base text-gray-400 transition-colors hover:text-white"
            >
              密码登录
            </button>
          </div>

          <div className="space-y-6 px-4">
            <div className="flex items-center border-b border-[#4b4c53] py-2 transition-colors focus-within:border-[#00b2ff]">
              <button
                type="button"
                className="mr-4 flex items-center text-gray-300 focus:outline-none"
              >
                +86 <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <input
                type="tel"
                placeholder="请输入手机号"
                className="w-full flex-1 border-none bg-transparent p-0 text-white placeholder:text-gray-500 focus:outline-none focus:ring-0"
              />
            </div>
            <div className="flex items-center border-b border-[#4b4c53] py-2 transition-colors focus-within:border-[#00b2ff]">
              <input
                type="text"
                placeholder="请输入验证码"
                className="w-full flex-1 border-none bg-transparent p-0 text-white placeholder:text-gray-500 focus:outline-none focus:ring-0"
              />
              <button
                type="button"
                className="ml-4 whitespace-nowrap text-sm text-[#00b2ff] transition-colors hover:text-blue-400"
              >
                获取验证码
              </button>
            </div>
            <button
              type="button"
              className="mt-8 w-full rounded-full bg-[#00b2ff] py-3 text-lg font-medium text-white shadow-lg shadow-[#00b2ff]/20 transition-colors hover:bg-blue-500"
            >
              登录
            </button>
          </div>

          <div className="mt-12 px-4">
            <div className="relative mb-6 flex items-center justify-center">
              <div className="absolute h-px w-full bg-[#4b4c53]" />
              <span className="relative z-10 bg-[#2b2c34] px-4 text-xs text-[#888992]">
                其他方式登录
              </span>
            </div>
            <div className="mb-8 flex justify-center gap-6">
              <SocialLoginButton className="bg-[#ff7a00]" label="淘" />
              <SocialLoginButton className="bg-[#00a1ff]" label="支" />
              <SocialLoginButton className="bg-[#07c160]" icon={<MessageCircle className="h-[18px] w-[18px]" />} />
              <SocialLoginButton className="bg-[#12b7f5]" icon={<Users className="h-[18px] w-[18px]" />} />
              <SocialLoginButton className="bg-[#ff5a5a] text-[10px] font-bold" label="微博" />
            </div>
            <div className="flex items-center justify-center gap-2 text-center text-xs text-[#888992]">
              <input
                type="checkbox"
                className="h-3 w-3 rounded-full border border-gray-500 bg-transparent text-[#00b2ff] accent-[#00b2ff]"
              />
              <span>已阅读并同意优酷</span>
              <a href="#" className="text-[#00b2ff] hover:underline">
                《用户协议》
              </a>
              <a href="#" className="text-[#00b2ff] hover:underline">
                《隐私政策》
              </a>
              <a href="#" className="text-[#00b2ff] hover:underline">
                《儿童个人信息保护规则》
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SocialLoginButton({
  className,
  label,
  icon,
}: {
  className: string
  label?: string
  icon?: ReactNode
}) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full text-white transition-opacity hover:opacity-80",
        className,
      )}
    >
      {icon ?? <span className="text-xs font-bold">{label}</span>}
    </button>
  )
}
