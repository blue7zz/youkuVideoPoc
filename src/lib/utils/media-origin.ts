/** 从媒体 URL 解析 origin，用于 preconnect；解析失败返回 null */
export function getMediaOrigin(url: string): string | null {
  try {
    return new URL(url).origin
  } catch {
    return null
  }
}
