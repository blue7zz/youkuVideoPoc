# Admin Feature Instructions

This folder owns the minimal admin frontend.

The admin is for MVP content management only.

Implement simple CRUD screens for:

- videos
- episodes
- banners
- homepage sections

Use:

- shadcn/ui
- React Hook Form
- Zod
- TanStack Query

Do not build a complex CMS.

Do not implement roles, permissions, audit logs, workflow approval, or media transcoding unless explicitly requested.

Admin pages may be client-heavy because they are form-driven.

Keep API contracts simple and JSON-based.

Every admin form should have:

- loading state
- submit state
- validation error state
- success feedback
