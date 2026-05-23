"use client"

import { useEffect, useState, type ReactNode } from "react"
import { ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { useLoginDialogStore } from "@/features/user/stores/login-dialog-store"

type LoginTab = "qr" | "sms" | "password"

/**
 * 登录弹窗 — 1:1 复刻优酷登录弹窗样式
 * 挂载于根布局，首页与播放页共用；z-index 高于顶栏与播放器。
 */
export function LoginDialog() {
  const isOpen = useLoginDialogStore((s) => s.isOpen)
  const close = useLoginDialogStore((s) => s.close)
  const [activeTab, setActiveTab] = useState<LoginTab>("sms")
  const [agreed, setAgreed] = useState(false)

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
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4"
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
        className="relative flex h-[500px] w-full max-w-[880px] overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BrandPanel />

        <div className="relative flex w-full flex-col bg-[#28292e] md:w-[60%]">
          <button
            type="button"
            onClick={close}
            className="absolute right-5 top-5 z-10 flex h-6 w-6 items-center justify-center text-[#8a8a8e] transition-colors hover:text-white"
            aria-label="关闭"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <LoginTabs activeTab={activeTab} onChange={setActiveTab} />

          <div className="flex flex-1 flex-col px-10 pb-8 pt-6">
            <div className="flex flex-1 flex-col justify-center">
              {activeTab === "qr" ? (
                <QrLoginPanel />
              ) : activeTab === "sms" ? (
                <SmsLoginForm />
              ) : (
                <PasswordLoginForm />
              )}
            </div>

            <SocialLoginSection agreed={agreed} setAgreed={setAgreed} />
          </div>
        </div>
      </div>
    </div>
  )
}

function BrandPanel() {
  return (
    <div className="relative hidden w-[40%] shrink-0 overflow-hidden md:block">
      <div className="absolute inset-0 bg-[#141419]" />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,120,0,0.55) 0%, transparent 45%, transparent 55%, rgba(0,190,255,0.5) 100%)",
        }}
      />
      <div className="pointer-events-none absolute -left-[15%] -top-[25%] h-[90%] w-[70%] rounded-full bg-[#ff6a00] opacity-70 blur-[90px]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[-10%] h-[80%] w-[75%] rounded-full bg-[#00beff] opacity-60 blur-[80px]" />
      <div className="pointer-events-none absolute left-[10%] top-[30%] h-[40%] w-[50%] rounded-full bg-[#ff9500] opacity-40 blur-[60px]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center text-white">
        <YoukuLogo className="mb-4 h-[72px] w-[72px]" />
        <h2
          id="login-dialog-title"
          className="text-[26px] font-bold"
        >
          优酷
        </h2>
        <p className="mt-5 text-[13px] font-light text-white/90">
          为好内容 全力以赴
        </p>
      </div>
    </div>
  )
}

function LoginTabs({
  activeTab,
  onChange,
}: {
  activeTab: LoginTab
  onChange: (tab: LoginTab) => void
}) {
  const tabs: { id: LoginTab; label: string }[] = [
    { id: "qr", label: "扫码登录" },
    { id: "sms", label: "短信登录" },
    { id: "password", label: "密码登录" },
  ]

  return (
    <div className="grid shrink-0 grid-cols-3 px-10 pt-12">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative pb-3 text-center text-[15px] transition-colors",
              isActive
                ? "font-medium text-[#00beff]"
                : "text-[#8a8a8e] hover:text-[#b0b0b4]",
            )}
          >
            {tab.label}
            {isActive ? (
              <span className="absolute bottom-0 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-[#00beff]" />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

function QrLoginPanel() {
  return (
    <div className="flex flex-col items-center py-4">
      <div className="flex h-[160px] w-[160px] items-center justify-center rounded-lg border border-[#4b4c53] bg-white p-3">
        <div className="grid h-full w-full grid-cols-5 grid-rows-5 gap-1">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "rounded-sm bg-[#1a1a1a]",
                i % 3 === 0 && "bg-[#28292e]",
              )}
            />
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-[#8a8a8e]">请使用优酷 App 扫码登录</p>
    </div>
  )
}

function SmsLoginForm() {
  return (
    <div className="space-y-7">
      <PhoneInput />
      <div className="flex items-center border-b border-[#4b4c53] py-2.5 transition-colors focus-within:border-[#00beff]">
        <input
          type="text"
          placeholder="请输入验证码"
          className="w-full flex-1 border-none bg-transparent p-0 text-[15px] text-white placeholder:text-[#66676d] focus:outline-none focus:ring-0"
        />
        <button
          type="button"
          className="ml-4 shrink-0 whitespace-nowrap text-[14px] text-[#00beff] transition-colors hover:text-[#33cbff]"
        >
          获取验证码
        </button>
      </div>
      <LoginButton />
    </div>
  )
}

function PasswordLoginForm() {
  return (
    <div className="space-y-7">
      <PhoneInput />
      <div className="flex items-center border-b border-[#4b4c53] py-2.5 transition-colors focus-within:border-[#00beff]">
        <input
          type="password"
          placeholder="请输入密码"
          className="w-full flex-1 border-none bg-transparent p-0 text-[15px] text-white placeholder:text-[#66676d] focus:outline-none focus:ring-0"
        />
      </div>
      <LoginButton />
    </div>
  )
}

function PhoneInput() {
  return (
    <div className="flex items-center border-b border-[#4b4c53] py-2.5 transition-colors focus-within:border-[#00beff]">
      <button
        type="button"
        className="flex shrink-0 items-center text-[15px] text-[#d0d0d4] focus:outline-none"
      >
        +86
        <ChevronDown className="ml-1 h-3.5 w-3.5 text-[#8a8a8e]" />
      </button>
      <span className="mx-3 h-4 w-px shrink-0 bg-[#4b4c53]" aria-hidden />
      <input
        type="tel"
        placeholder="请输入手机号"
        className="w-full flex-1 border-none bg-transparent p-0 text-[15px] text-white placeholder:text-[#66676d] focus:outline-none focus:ring-0"
      />
    </div>
  )
}

function LoginButton() {
  return (
    <button
      type="button"
      className="mt-2 w-full rounded-full bg-[#00beff] py-3 text-[16px] font-medium text-white transition-colors hover:bg-[#00a8e0]"
    >
      登录
    </button>
  )
}

function SocialLoginSection({
  agreed,
  setAgreed,
}: {
  agreed: boolean
  setAgreed: (value: boolean) => void
}) {
  return (
    <div className="mt-auto shrink-0 pt-6">
      <div className="relative mb-6 flex items-center justify-center">
        <div className="absolute h-px w-full bg-[#4b4c53]" />
        <span className="relative z-10 bg-[#28292e] px-4 text-[12px] text-[#8a8a8e]">
          其他方式登录
        </span>
      </div>

      <div className="mb-6 flex justify-center gap-5">
        <SocialLoginButton className="bg-[#ff5000]" label="淘" />
        <SocialLoginButton className="bg-[#00a1ff]" label="支" />
        <SocialLoginButton className="bg-[#07c160]" icon={<WechatIcon />} />
        <SocialLoginButton className="bg-[#12b7f5]" icon={<QqIcon />} />
        <SocialLoginButton className="bg-[#e6162d]" icon={<WeiboIcon />} />
      </div>

      <AgreementCheckbox agreed={agreed} onChange={setAgreed} />
    </div>
  )
}

function AgreementCheckbox({
  agreed,
  onChange,
}: {
  agreed: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <label className="mx-auto flex max-w-[340px] cursor-pointer items-start gap-2">
      <button
        type="button"
        role="checkbox"
        aria-checked={agreed}
        onClick={() => onChange(!agreed)}
        className={cn(
          "mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors",
          agreed
            ? "border-[#00beff] bg-[#00beff]"
            : "border-[#66676d] bg-transparent",
        )}
      >
        {agreed ? (
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        ) : null}
      </button>
      <span className="text-[11px] leading-[1.7] text-[#8a8a8e]">
        已阅读并同意优酷
        <a href="#" className="text-[#00beff] hover:underline">
          《用户协议》
        </a>
        <a href="#" className="text-[#00beff] hover:underline">
          《隐私政策》
        </a>
        <a href="#" className="text-[#00beff] hover:underline">
          《儿童个人信息保护规则》
        </a>
      </span>
    </label>
  )
}

function YoukuLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M14.5 15C14.5 23.0081 8.00813 29.5 0 29.5V0.5C8.00813 0.5 14.5 6.99187 14.5 15Z"
        fill="white"
      />
      <path
        d="M15 15C15 6.99187 21.4919 0.5 29.5 0.5V29.5C21.4919 29.5 15 23.0081 15 15Z"
        fill="white"
      />
    </svg>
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
        "flex h-9 w-9 items-center justify-center rounded-full text-white transition-opacity hover:opacity-85",
        className,
      )}
    >
      {icon ?? <span className="text-[13px] font-bold">{label}</span>}
    </button>
  )
}

function WechatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
      aria-hidden
    >
      <path d="M8.5 5C5.5 5 3 6.9 3 9.3c0 1.4.8 2.6 2 3.5L4 15l2.4-1.2c.7.2 1.5.6 2.1.6.1 0 .2 0 .3-.1-.1-.3-.1-.6-.1-.9 0-2.4 2.3-4.3 5.3-4.3.3 0 .6 0 .9.1C14.1 6.2 11.5 5 8.5 5zm-2.2 3.5c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7zm4.4 0c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7zM20 10.5c0-2.1-2.2-3.8-5-3.8S10 8.4 10 10.5s2.2 3.8 5 3.8c.6 0 1.2-.1 1.8-.3l2 1-.6-1.8c1-.8 1.8-1.9 1.8-3.2zm-6.5-.8c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6zm3.2 0c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" />
    </svg>
  )
}

function QqIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 4c-4.2 0-7.5 2.4-7.5 5.4 0 1.6.9 3 2.4 3.9-.3.9-.9 2.4-1.1 2.9-.1.3.2.5.4.4.6-.2 2.4-1.3 3.1-1.8.5.1 1 .2 1.6.2 4.2 0 7.5-2.4 7.5-5.4S16.2 4 12 4z" />
    </svg>
  )
}

function WeiboIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
      aria-hidden
    >
      <path d="M10.2 17.5c-3.1.2-5.7-1-5.9-2.7-.2-1.7 2-3.4 5.1-3.6 3.1-.2 5.7 1 5.9 2.7.2 1.7-2 3.4-5.1 3.6zm-.3-5.8c-2.2.1-3.9 1.2-3.8 2.4.1 1.2 1.9 2 4.1 1.9 2.2-.1 3.9-1.2 3.8-2.4-.1-1.2-1.9-2-4.1-1.9zm7.8-.4c-.5-.1-.9.2-1 .7-.1.5.2.9.7 1 1.5.3 2.5.9 2.4 1.5-.1.6-1.3 1-2.9.8-.5-.1-.9.2-1 .6-.1.4.2.8.7.9 2.5.5 4.7-.1 5-1.5.3-1.4-1.5-2.8-3.9-3.2zM12 6.5c-4.8 0-8.7 2.7-8.7 6.1 0 .8.2 1.5.6 2.2 0 0-.5 2.2-.6 2.6-.1.4.3.6.6.4.4-.2 2.1-1.2 2.8-1.7.9.4 1.9.6 3 .6 4.8 0 8.7-2.7 8.7-6.1S16.8 6.5 12 6.5z" />
    </svg>
  )
}
