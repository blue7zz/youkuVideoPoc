# Player Feature Instructions

This folder owns all video playback functionality.

Use Video.js for the MVP player.

Do not build a full custom player from scratch unless explicitly requested.

The player should support:

- MP4 playback
- HLS playback
- poster
- play / pause
- progress
- volume
- fullscreen
- playback error state
- episode switching
- watch progress callback

Keep player business logic isolated from page components.

Do not put player state in global app stores unless it affects layout or user preference.

Use local component state for temporary playback state.

Use Zustand only for persistent player UI preferences such as:

- muted
- volume
- theater mode
- side panel collapsed

Do not implement DRM, payment, VIP restriction, anti-hotlinking, or danmaku in the MVP unless explicitly requested.
