"use client"

import { LoginDialog } from "@/features/user/components/login-dialog"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LoginDialog />
    </>
  )
}
