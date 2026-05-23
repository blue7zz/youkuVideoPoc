#!/usr/bin/env bash
# 短剧页素材下载脚本
#
# 用法：
#   1. 浏览器打开 https://www.youku.com/ku/webduanju
#   2. DevTools → Network，筛选 img / mp4
#   3. 将直链 CDN URL 填入下方变量
#   4. bash scripts/download-short-drama-assets.sh
#
# 合规：仅用于 MVP 视觉对齐；勿提交受版权保护的源站直链到公开仓库。
# 若直链失效，项目已内置 demo-vertical.mp4 与 poster-default.jpg 作为回退。

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/images/short-drama"
mkdir -p "$OUT"

# --- 在此填入从优酷页面 Network 面板复制的 URL（可选）---
POSTER_URL="${POSTER_URL:-}"
VIDEO_URL="${VIDEO_URL:-}"

if [[ -n "$POSTER_URL" ]]; then
  echo "Downloading poster..."
  curl -fsSL -L "$POSTER_URL" -o "$OUT/poster-default.jpg"
fi

if [[ -n "$VIDEO_URL" ]]; then
  echo "Downloading video..."
  curl -fsSL -L "$VIDEO_URL" -o "$OUT/demo-vertical.mp4"
fi

if [[ ! -f "$OUT/demo-vertical.mp4" ]]; then
  echo "Fallback: demo-vertical.mp4"
  curl -fsSL -L "https://www.w3schools.com/html/mov_bbb.mp4" -o "$OUT/demo-vertical.mp4"
fi

if [[ ! -f "$OUT/poster-default.jpg" ]]; then
  echo "Fallback: poster-default.jpg"
  curl -fsSL -L "https://picsum.photos/seed/shortdrama1/360/640" -o "$OUT/poster-default.jpg"
fi

echo "Done. Assets in $OUT"
