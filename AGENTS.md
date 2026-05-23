# AGENTS.md

## Project Overview

This is a Next.js video portal frontend project inspired by large video streaming websites.

The goal is to build a working MVP frontend in about 15 days.

The backend should be treated as a simple JSON API. Do not design complex backend architecture, databases, authentication systems, media transcoding, DRM, payment, recommendation algorithms, or CDN infrastructure unless explicitly requested.

Focus on frontend implementation quality, clear page structure, reusable components, typed API contracts, mock-first development, and fast iteration.

## Tech Stack

Use the following frontend stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react
- Embla Carousel
- DPlayer for the MVP video player (MP4 + HLS + built-in danmaku UI)
- hls.js only when direct HLS handling is needed outside DPlayer
- TanStack Query for client-side server state
- Zustand for local UI state
- React Hook Form for forms
- Zod for API response validation and form validation
- pnpm as the package manager

Do not introduce Redux, MobX, GraphQL, tRPC, Ant Design Pro, Material UI, micro-frontends, or a custom video player framework unless explicitly requested.

## Main Product Scope

The MVP frontend should include:

- Home page
- Channel pages
- Video detail page
- Watch/player page
- Search page
- Ranking page
- Favorites page
- Watch history page
- Minimal login dialog or login page
- Minimal admin frontend for managing videos, banners, and homepage sections

Do not implement real payment, real VIP subscription, DRM, transcoding, live streaming, large-scale danmaku, real recommendation algorithms, or production-grade anti-hotlinking in the first version.

## Routing Rules

Use Next.js App Router.

Recommended route structure:

```txt
src/app/
  layout.tsx
  globals.css
  not-found.tsx
  error.tsx
  loading.tsx

  (site)/
    layout.tsx
    page.tsx
    channel/[slug]/page.tsx
    video/[id]/page.tsx
    search/page.tsx
    rank/page.tsx
    history/page.tsx
    favorites/page.tsx

  watch/
    layout.tsx
    [episodeId]/page.tsx

  auth/
    login/page.tsx

  admin/
    layout.tsx
    page.tsx
    videos/page.tsx
    videos/new/page.tsx
    videos/[id]/edit/page.tsx
    banners/page.tsx
    sections/page.tsx
```

The `watch` route should use its own layout because the video playback page has a different layout from normal site pages.

## Directory Structure

Use feature-based organization.

```txt
src/
  app/
  components/
    ui/
    layout/
    common/

  features/
    home/
      api/
      components/
      schemas/
      types.ts

    channel/
      api/
      components/
      schemas/
      types.ts

    video/
      api/
      components/
      schemas/
      types.ts

    watch/
      api/
      components/
      hooks/
      schemas/
      types.ts

    player/
      components/
      hooks/
      stores/
      types.ts

    search/
      api/
      components/
      schemas/
      types.ts

    user/
      api/
      components/
      hooks/
      schemas/
      types.ts

    admin/
      api/
      components/
      schemas/
      types.ts

  lib/
    http/
      request.ts
      error.ts
    utils/
    constants/

  stores/
  mocks/
```

Do not put all components into one large `components` folder.

Feature-specific components should stay inside their feature folder.

Only truly reusable components should go into:

```txt
src/components/common/
src/components/layout/
src/components/ui/
```

## Server and Client Component Rules

Use Server Components by default.

Use Client Components only when the component needs:

- React state
- event handlers
- browser APIs
- video playback APIs
- TanStack Query hooks
- Zustand hooks
- form interactions
- carousel interactions
- dialogs, dropdowns, sheets, or client-side menus

Examples that should usually be Server Components:

- Home page
- Channel page
- Video detail page shell
- Search page shell
- Static section layout
- SEO content

Examples that should usually be Client Components:

- Video player
- Favorite button
- Login dialog
- Search input
- Filter bar with interactions
- Embla carousel
- Episode switcher
- Watch progress tracking
- Admin forms

Do not add `"use client"` at the top of a page or large layout unless it is truly necessary.

## API Layer Rules

Never call `fetch()` directly inside random components.

Use a dedicated API function inside the related feature folder.

Good:

```txt
src/features/home/api/get-home-page-data.ts
src/features/video/api/get-video-detail.ts
src/features/watch/api/get-watch-page-data.ts
src/features/search/api/search-videos.ts
```

Bad:

```txt
fetch('/api/videos') directly inside VideoCard.tsx
```

All API calls should go through the shared request wrapper:

```txt
src/lib/http/request.ts
```

Use Zod schemas for important API responses.

The frontend owns the DTO contracts. The backend should conform to the frontend contracts, not the other way around.

## API Contract Style

Prefer simple REST-style JSON APIs.

Expected minimal API list:

```txt
GET    /home
GET    /channels
GET    /channels/:slug/videos
GET    /videos/:id
GET    /episodes/:episodeId/watch
GET    /search

POST   /auth/login
GET    /me
GET    /me/history
POST   /me/history
GET    /me/favorites
POST   /me/favorites
DELETE /me/favorites/:videoId

GET    /admin/videos
POST   /admin/videos
PUT    /admin/videos/:id
DELETE /admin/videos/:id

GET    /admin/banners
POST   /admin/banners
PUT    /admin/banners/:id

GET    /admin/sections
POST   /admin/sections
PUT    /admin/sections/:id
```

Do not design complex backend workflows unless the user explicitly asks.

## Mock-First Development

The frontend must be able to run without a real backend.

Use mock data under:

```txt
src/mocks/
```

Recommended files:

```txt
src/mocks/home.ts
src/mocks/videos.ts
src/mocks/channels.ts
src/mocks/watch.ts
src/mocks/search.ts
src/mocks/user.ts
src/mocks/admin.ts
```

Support switching between mock data and real API with an environment variable:

```txt
NEXT_PUBLIC_USE_MOCK=true
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

When backend APIs are missing, implement against mocks first and keep the API function shape stable.

## Core DTOs

Use these shapes as the frontend contract unless explicitly changed.

```ts
export type VideoCardItem = {
  id: string
  title: string
  coverUrl: string
  href: string
  subtitle?: string
  badge?: 'VIP' | '独播' | '首播' | '热播'
  score?: number
  updateText?: string
  category?: string
}

export type BannerItem = {
  id: string
  title: string
  description?: string
  imageUrl: string
  href: string
  videoId?: string
}

export type HomeSection = {
  id: string
  title: string
  slug: string
  layout: 'grid' | 'row' | 'rank' | 'large-card'
  items: VideoCardItem[]
}

export type HomePageData = {
  banners: BannerItem[]
  sections: HomeSection[]
  rankings?: VideoCardItem[]
  continueWatching?: VideoCardItem[]
}

export type Episode = {
  id: string
  title: string
  episodeNo: number
  duration?: number
  playUrl: string
  playType: 'mp4' | 'hls'
}

export type WatchPageData = {
  video: {
    id: string
    title: string
    description?: string
    coverUrl: string
  }
  currentEpisode: Episode
  episodes: Episode[]
  relatedVideos: VideoCardItem[]
  progress?: {
    seconds: number
    duration: number
  }
}
```

## State Management Rules

Use the right state tool for the right job.

Use Server Components or server fetch for:

- Home page data
- Channel data
- Video detail data
- Initial watch page data
- SEO-related data

Use TanStack Query for:

- Favorites
- Watch history
- User profile
- Search interactions
- Admin lists
- Admin mutations
- Client-side pagination or load-more interactions

Use Zustand for:

- Login dialog open/close state
- Mobile menu state
- Player UI state
- Theater mode
- Volume preference
- Mute preference
- Layout toggles

Use URL query params for:

- Search keyword
- Channel filters
- Sort order
- Page number
- Tag filters

Do not store URL state in Zustand.

Do not store server lists globally in Zustand.

## UI and Styling Rules

Use Tailwind CSS for styling.

Use shadcn/ui for base components:

- Button
- Dialog
- Sheet
- Tabs
- DropdownMenu
- Input
- Textarea
- Select
- Badge
- Skeleton
- Avatar
- Tooltip
- ScrollArea
- Table
- Form

Use `lucide-react` for icons.

Use `cn()` from `src/lib/utils/cn.ts` for conditional class names.

Prefer composition over deeply configurable components.

Do not introduce a heavy UI library.

Do not hardcode duplicated card styles. Create reusable video card components.

## Video Card Rules

Create reusable card components:

```txt
VideoCard
VideoGrid
VideoRow
SectionRow
RankingList
```

Support at least:

- cover image
- title
- subtitle
- badge
- score
- update text
- hover effect
- link to detail page

Recommended image ratios:

```txt
Poster card: aspect-[3/4]
Landscape card: aspect-video
Banner: aspect-[16/5]
Avatar: aspect-square
```

## Player Rules

The MVP player uses **DPlayer** (`dplayer`). Do not replace it with Video.js or a from-scratch custom player unless explicitly requested.

The player must be isolated inside:

```txt
src/features/player/
```

Recommended files:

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

### DPlayer integration rules

- Import DPlayer only on the client: `await import("dplayer")` inside `useEffect`, or wrap the player with `next/dynamic(..., { ssr: false })` from the watch page. Never use a top-level `import DPlayer from "dplayer"` in modules that can be evaluated during SSR (DPlayer references `self` and will crash).
- Load `dplayer-overrides.css` next to the player component to fix Tailwind preflight conflicts with DPlayer control-bar SVGs.
- Map episode `playType` to DPlayer video type: `'hls'` for HLS URLs, `'normal'` for MP4.
- Keep the player container at `aspect-video` while loading; use a poster overlay for loading state, not `opacity: 0` on the DPlayer root (that breaks control-bar layout).

The video player should support:

- MP4 playback
- HLS playback (via DPlayer `type: 'hls'`)
- poster image
- play / pause
- progress
- volume / mute (sync with `player-store`)
- fullscreen
- playback error state and retry
- episode switching (remount or re-init on `episode.id` / `playUrl` change)
- progress reporting callback
- MVP danmaku (DPlayer danmaku API + optional preset pool from watch page props)

Do not build a custom full video player UI from scratch in the MVP.

Do not add Video.js unless explicitly migrating away from DPlayer.

Do not implement DRM, payment restrictions, or production anti-hotlinking unless explicitly requested.

## Forms

Use React Hook Form with Zod.

Admin forms should use schemas.

Recommended admin forms:

- video create/edit
- episode create/edit
- banner create/edit
- homepage section create/edit

Do not write uncontrolled large forms manually.

## Error, Loading, and Empty States

Every major page should have:

- loading state
- error state
- empty state

Use shadcn `Skeleton` for loading states.

Use reusable components:

```txt
src/components/common/empty-state.tsx
src/components/common/error-state.tsx
src/components/common/loading-card.tsx
src/components/common/image-with-fallback.tsx
```

## Performance Rules

Use Server Components when possible.

Avoid unnecessary client components.

Lazy-load below-the-fold content when appropriate.

Do not pass huge objects into deeply nested client components unless necessary.

Use image fallback handling.

Avoid large dependencies.

Avoid client-side rendering the entire application.

## Accessibility Rules

Interactive elements must be keyboard accessible.

Buttons must use `<button>` unless navigation is intended.

Navigation should use Next.js `Link`.

Images must have meaningful `alt` text.

Dialogs and sheets should use shadcn/ui accessible primitives.

## Code Style

Use TypeScript strictly.

Avoid `any` unless there is a clear reason.

Prefer named exports.

Use clear file names:

```txt
get-home-page-data.ts
get-video-detail.ts
get-watch-page-data.ts
search-videos.ts
favorite-video.ts
update-watch-progress.ts
```

Components use PascalCase.

Hooks use `useXxx`.

Types use PascalCase.

Do not create files larger than necessary. Split large components into smaller feature components.

## Environment Variables

Use these frontend environment variables:

```txt
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_USE_MOCK=
```

Never expose secrets with `NEXT_PUBLIC_`.

Do not add private backend secrets to the frontend project.

## Package Management

Use pnpm.

Before adding a new dependency, check whether the existing stack can solve the problem.

Do not add new production dependencies without a clear reason.

## Commands

Use the scripts defined in `package.json`.

Expected commands:

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm format
```

Before finishing a coding task, run the most relevant checks available in `package.json`.

At minimum, run:

```bash
pnpm lint
pnpm typecheck
```

If build-related files or Next.js routing are changed, also run:

```bash
pnpm build
```

If a command does not exist, do not invent it. Report that it is missing and suggest adding it.

## Git and Change Safety

Do not rewrite unrelated files.

Do not reformat the entire repository unless asked.

Do not change public DTOs casually.

Do not remove mock data unless the real API replacement is ready.

Do not rename routes or feature folders without checking all imports.

Do not modify generated shadcn/ui components heavily unless needed.

## When Implementing a Feature

Follow this order:

1. Identify the route and feature folder.
2. Check existing types and schemas.
3. Add or update mock data.
4. Add or update API function.
5. Add or update components.
6. Add loading, error, and empty states.
7. Wire the page.
8. Run lint and typecheck.
9. Summarize changed files and behavior.

## When Unsure

Prefer the simplest MVP implementation.

Prefer frontend-only mock implementation over backend complexity.

Prefer typed DTOs over loose objects.

Prefer reusable components over copy-pasted page code.

Ask only when the decision affects product scope, routing, public API contracts, or major dependencies.

## Things Not To Do

Do not copy assets, logos, names, images, video URLs, or copyrighted content from Youku.

Do not call the product "Youku" in code or UI unless it is only mentioned in internal planning text.

Do not implement scraping.

Do not depend on Youku private APIs.

Do not use real copyrighted video content.

Use placeholder, self-owned, public-domain, or properly licensed demo content.

## Updating This File

When the user corrects a repeated mistake, update this `AGENTS.md` so future AI coding sessions follow the new rule.

Keep this file focused on persistent project rules. Do not add temporary task details here.
