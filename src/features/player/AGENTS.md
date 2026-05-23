# Player Feature Instructions

This folder owns all video playback functionality.

Use **DPlayer** (`dplayer`) for the MVP player. This matches the current implementation in `video-player.tsx`.

Do not replace DPlayer with Video.js or a from-scratch custom player unless explicitly requested.

## Required integration pattern

- **Client-only load**: dynamic `import("dplayer")` inside `useEffect`, or consume the player through `next/dynamic(..., { ssr: false })` on the watch page.
- **Styles**: import `@/features/player/dplayer-overrides.css` with the player component.
- **Video types**: `episode.playType === 'hls'` → DPlayer `type: 'hls'`; otherwise `type: 'normal'` (MP4).
- **Layout**: keep `aspect-video` on the wrapper; show poster overlay while loading; do not hide the DPlayer container with `opacity: 0` during init.

## Recommended files

```txt
src/features/player/components/video-player.tsx
src/features/player/components/player-skeleton.tsx
src/features/player/components/player-error.tsx
src/features/player/components/danmaku-input.tsx
src/features/player/dplayer-overrides.css
src/features/player/hooks/use-player-progress.ts
src/features/player/stores/player-store.ts
src/features/player/types.ts
```

Optional later: `use-player-hotkeys.ts` if keyboard shortcuts are added.

## Capabilities

The player should support:

- MP4 playback
- HLS playback
- poster image
- play / pause
- progress
- volume / mute
- fullscreen
- playback error state and retry
- episode switching
- watch progress callback
- MVP danmaku (DPlayer danmaku + optional preset pool from watch props)

## State

Keep player business logic isolated from page components.

Do not put transient playback state in global app stores.

Use Zustand only for persistent player UI preferences such as:

- muted
- volume
- danmaku enabled
- theater mode (if added)

## Dependencies

- Use `dplayer` and `@types/dplayer`.
- Do not add Video.js for new work.
- Add `hls.js` only if you need direct HLS handling outside DPlayer (DPlayer already handles HLS for `type: 'hls'`).

Do not implement DRM, payment, VIP restriction, or production anti-hotlinking in the MVP unless explicitly requested.
