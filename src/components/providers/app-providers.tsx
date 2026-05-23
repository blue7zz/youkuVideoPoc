"use client"

import { BfcacheRefresh } from "@/components/providers/bfcache-refresh"
import { LoginDialog } from "@/features/user/components/login-dialog"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BfcacheRefresh />
      {children}
      <LoginDialog />
    </>
  )
}
