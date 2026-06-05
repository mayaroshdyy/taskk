# DevConnect

A full-stack developer community platform built with Next.js 16, featuring a modern UI similar to Hashnode and Dev.to.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Database:** SQLite via Prisma v7
- **Authentication:** NextAuth.js v5 (Credentials provider)
- **Validation:** Zod v4
- **Fonts:** Geist (Geist Sans + Geist Mono)

## Features

### Modules Implemented

| Module | Features |
|--------|----------|
| **Environment & Config** | `.env`, `next/font`, `next/image`, private folders (`_components`, `_lib`) |
| **Layouts & Metadata** | Root layout, dashboard layout, templates, static & dynamic metadata, active nav links, programmatic navigation |
| **Routing** | `/feed`, `/feed/[postId]`, `/feed/[postId]/comments`, `/users/[userId]/posts/[postId]`, `/docs/[[...slug]]`, route groups, custom 404, searchParams filtering |
| **Parallel Routes** | `@stats` slot, `@activity` slot, `default.tsx`, intercepting routes, modal post preview |
| **Loading & Error** | `loading.tsx`, `error.tsx`, `global-error.tsx`, reset functionality |
| **API Routes** | Full CRUD: GET/POST/PATCH/DELETE for posts, comments, users, likes, revalidation |
| **Data Fetching** | `generateStaticParams`, dynamic params, streaming comments with Suspense, Context Provider, server/client interleaving |
| **Caching** | Request memoization, parallel fetching, sequential fetching, time-based revalidation, `revalidatePath`, `revalidateTag` |
| **Server Actions** | Create/Edit/Delete posts, Zod validation, `useActionState`, `useFormStatus`, `useOptimistic` |
| **Authentication** | Login, register, logout, session persistence, protected dashboard, ownership validation, user statistics |

### UI Pages

- Home (landing page with hero, features, recent posts)
- Feed (filterable post listing)
- Post Details (full article view)
- Create Post (form with validation)
- Edit Post (pre-filled form)
- User Profile (public profile with posts)
- Dashboard (protected user dashboard with stats)
- Login
- Docs (multi-page documentation)
- Settings (profile editor)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Install dependencies
npm install

# Set up the database
npx prisma db push

# Seed the database with sample data
npx tsx prisma/seed.ts

# Start the development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Seed Data

The seed script creates:
- 3 users: alice@example.com, bob@example.com, charlie@example.com (password: `password123`)
- 8 tags: react, nextjs, typescript, javascript, nodejs, python, rust, devops
- 6 published posts with comments and likes

## Project Structure

```
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Database seed script
│   └── migrations/            # Database migrations
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── (auth)/            # Auth route group (login)
│   │   ├── (dashboard)/       # Dashboard route group
│   │   ├── @modal/            # Parallel route: modal
│   │   ├── @stats/            # Parallel route: stats
│   │   ├── @activity/         # Parallel route: activity
│   │   ├── feed/              # Feed pages
│   │   ├── posts/             # Post pages
│   │   ├── users/             # User pages
│   │   ├── docs/              # Documentation pages
│   │   ├── api/               # API route handlers
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── _components/           # Private components directory
│   │   ├── ui/                # Reusable UI components
│   │   ├── layout/            # Layout components
│   │   ├── posts/             # Post-related components
│   │   ├── comments/          # Comment components
│   │   ├── auth/              # Auth components
│   │   ├── feed/              # Feed components
│   │   └── users/             # User components
│   ├── _lib/                  # Private library directory
│   │   ├── db.ts              # Prisma client singleton
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── auth.config.ts     # Auth config (middleware-safe)
│   │   ├── validations.ts     # Zod validation schemas
│   │   ├── utils.ts           # Utility functions
│   │   └── actions/           # Server actions
│   └── _types/                # TypeScript type definitions
├── middleware.ts              # Auth middleware
├── prisma.config.ts           # Prisma v7 configuration
└── .env                       # Environment variables
```

## Available Routes

See [ROUTES.md](./ROUTES.md) for the complete route table.

## API Usage

### List Posts

```bash
curl http://localhost:3000/api/posts?tag=react&sort=latest&page=1
```

### Create Post (authenticated)

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Cookie: <session-cookie>" \
  -d '{"title":"My Post","content":"Post content","tags":["react","nextjs"]}'
```

## Default Accounts

| Email | Password | Role |
|-------|----------|------|
| alice@example.com | password123 | Author |
| bob@example.com | password123 | Author |
| charlie@example.com | password123 | Author |
