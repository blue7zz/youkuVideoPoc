let prefetched = false

export function prefetchDPlayer() {
  if (prefetched || typeof window === "undefined") return
  prefetched = true
  void import("dplayer")
}
