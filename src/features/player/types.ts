import type { Episode } from "@/features/watch/types"

export type PlayerState = {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isFullscreen: boolean
  theaterMode: boolean
  isLoading: boolean
  error: string | null
}

export type PlayerProps = {
  episode: Episode
  poster?: string
  onProgress?: (seconds: number, duration: number) => void
  onEnded?: () => void
  onEpisodeChange?: (episode: Episode) => void
  episodes?: Episode[]
  autoPlay?: boolean
}
