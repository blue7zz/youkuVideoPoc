/**
 * 由种子字符串生成稳定的 mock 评分，避免 Math.random 在 SSR/CSR 间不一致导致水合失败。
 */
export function mockScoreFromSeed(
  seed: string,
  min = 7,
  spread = 2.5,
): number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  const unit = (hash % 1000) / 1000
  return Math.round((min + unit * spread) * 10) / 10
}
