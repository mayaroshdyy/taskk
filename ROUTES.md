# DevConnect Routes

## Public Routes

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Home/landing page with hero, features, recent posts |
| `/feed` | Dynamic | Post feed with searchParams filtering (tag, search, sort) |
| `/feed/[postId]` | Dynamic | Single post detail page |
| `/feed/[postId]/comments` | Dynamic | Standalone comments view for a post |
| `/users/[userId]` | Dynamic | User profile with their published posts |
| `/users/[userId]/posts/[postId]` | Dynamic | User's specific post detail |
| `/posts/[id]` | Dynamic | Public single post view |
| `/docs` | Static | Documentation overview |
| `/docs/getting-started` | Static | Getting Started guide |
| `/docs/writing-posts` | Static | Writing Posts guide |
| `/docs/api` | Static | API Reference |
| `/login` | Dynamic | Login page (redirects to dashboard if authenticated) |

## Protected Routes (require authentication)

| Route | Description |
|-------|-------------|
| `/dashboard` | User dashboard with stats and recent posts |
| `/posts/new` | Create a new post |
| `/posts/[id]/edit` | Edit a post (ownership required) |
| `/settings` | User settings/profile editor |

## API Routes

| Route | Method | Description | Auth |
|-------|--------|-------------|------|
| `/api/auth/[...nextauth]` | GET, POST | NextAuth.js authentication | - |
| `/api/posts` | GET | List posts (filters: tag, search, sort, page) | - |
| `/api/posts` | POST | Create a new post | Required |
| `/api/posts/[id]` | GET | Get single post with relations | - |
| `/api/posts/[id]` | PATCH | Update a post | Required + Owner |
| `/api/posts/[id]` | DELETE | Delete a post | Required + Owner |
| `/api/comments` | GET | List comments for a post (query: postId) | - |
| `/api/comments` | POST | Create a comment | Required |
| `/api/users/[userId]` | GET | Get user profile with stats | - |
| `/api/users/[userId]` | PATCH | Update user settings | Required + Owner |
| `/api/likes` | POST | Toggle like on a post | Required |
| `/api/revalidate` | POST | Revalidate cache (path/tag) | Secret header |

## Parallel Routes

| Route | Slot | Description |
|-------|------|-------------|
| `@modal/default` | Modal | Empty modal (no modal shown) |
| `@modal/(.)feed/[postId]` | Modal | Intercepted post preview modal from feed |
| `@stats/default` | Stats | Site statistics sidebar |
| `@activity/default` | Activity | Recent activity sidebar |

## Route Groups

| Group | Routes |
|-------|--------|
| `(auth)` | `/login` |
| `(dashboard)` | `/dashboard`, `/settings` |

## Special Files

| File | Description |
|------|-------------|
| `/not-found` | Custom 404 page |
| `/global-error` | Global error boundary |
| `/feed/loading` | Feed loading skeleton |
| `/dashboard/loading` | Dashboard loading skeleton |
| `/feed/error` | Feed error boundary |
| `/dashboard/error` | Dashboard error boundary |
