import { WatchHeader } from "@/features/watch/components/watch-header"

export default function WatchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <WatchHeader />
      {children}
    </div>
  )
}
