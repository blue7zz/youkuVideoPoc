export const SHORT_DRAMA_WINDOW_OVERSCAN = 1

export function isInRenderWindow(
  index: number,
  activeIndex: number,
  itemCount: number,
  overscan: number = SHORT_DRAMA_WINDOW_OVERSCAN,
): boolean {
  if (itemCount <= 0) return false
  const min = Math.max(0, activeIndex - overscan)
  const max = Math.min(itemCount - 1, activeIndex + overscan)
  return index >= min && index <= max
}

export function shouldMountPlayer(index: number, activeIndex: number): boolean {
  return index === activeIndex
}
