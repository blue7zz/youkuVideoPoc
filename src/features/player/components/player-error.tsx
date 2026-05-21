import { AlertCircle } from "lucide-react"

type PlayerErrorProps = {
  message?: string
  onRetry?: () => void
}

export function PlayerError({
  message = "视频加载失败，请稍后重试",
  onRetry,
}: PlayerErrorProps) {
  return (
    <div className="relative aspect-video w-full bg-gray-950 rounded-lg overflow-hidden flex flex-col items-center justify-center gap-4 text-white">
      <AlertCircle className="h-12 w-12 text-gray-400" />
      <p className="text-sm text-gray-400">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full bg-white/10 px-6 py-2 text-sm text-white transition-colors hover:bg-white/20"
        >
          重新加载
        </button>
      )}
    </div>
  )
}
