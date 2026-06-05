import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash("password123", 12);

  const alice = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: {
      name: "Alice Johnson",
      email: "alice@example.com",
      username: "alice",
      password,
      bio: "Full-stack developer passionate about React and Node.js",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=alice",
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@example.com" },
    update: {},
    create: {
      name: "Bob Smith",
      email: "bob@example.com",
      username: "bob",
      password,
      bio: "Backend engineer who loves Rust and Go",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=bob",
    },
  });

  const charlie = await prisma.user.upsert({
    where: { email: "charlie@example.com" },
    update: {},
    create: {
      name: "Charlie Davis",
      email: "charlie@example.com",
      username: "charlie",
      password,
      bio: "DevOps engineer and cloud architecture enthusiast",
      image: "https://api.dicebear.com/9.x/avataaars/svg?seed=charlie",
    },
  });

  const tags = await Promise.all([
    prisma.tag.upsert({ where: { name: "react" }, update: {}, create: { name: "react" } }),
    prisma.tag.upsert({ where: { name: "nextjs" }, update: {}, create: { name: "nextjs" } }),
    prisma.tag.upsert({ where: { name: "typescript" }, update: {}, create: { name: "typescript" } }),
    prisma.tag.upsert({ where: { name: "javascript" }, update: {}, create: { name: "javascript" } }),
    prisma.tag.upsert({ where: { name: "nodejs" }, update: {}, create: { name: "nodejs" } }),
    prisma.tag.upsert({ where: { name: "python" }, update: {}, create: { name: "python" } }),
    prisma.tag.upsert({ where: { name: "rust" }, update: {}, create: { name: "rust" } }),
    prisma.tag.upsert({ where: { name: "devops" }, update: {}, create: { name: "devops" } }),
  ]);

  const reactTag = tags.find(t => t.name === "react")!;
  const nextjsTag = tags.find(t => t.name === "nextjs")!;
  const typescriptTag = tags.find(t => t.name === "typescript")!;
  const javascriptTag = tags.find(t => t.name === "javascript")!;
  const nodejsTag = tags.find(t => t.name === "nodejs")!;
  const pythonTag = tags.find(t => t.name === "python")!;
  const rustTag = tags.find(t => t.name === "rust")!;
  const devopsTag = tags.find(t => t.name === "devops")!;

  const posts = [
    {
      title: "Getting Started with Next.js 15",
      content: `Next.js 15 is here with a ton of new features! Let's explore what's new.

## App Router

The App Router is now stable and recommended for all new projects. It provides:
- Server Components by default
- Nested layouts and templates
- Streaming and Suspense
- Server Actions for mutations

## React 19

Next.js 15 ships with React 19 support, bringing:
- Actions
- useActionState
- useOptimistic
- useFormStatus

## Getting Started

To create a new Next.js 15 project:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will scaffold a new project with all the latest features enabled.

## Conclusion

Next.js 15 is a massive step forward for React development. The combination of Server Components, Actions, and React 19 makes building full-stack applications easier than ever.`,
      excerpt: "Exploring the new features in Next.js 15 including the App Router, React 19 support, and Server Actions.",
      published: true,
      authorId: alice.id,
      tags: [nextjsTag.id, reactTag.id, typescriptTag.id],
    },
    {
      title: "TypeScript Best Practices in 2026",
      content: `TypeScript continues to evolve. Here are the best practices for 2026.

## Strict Mode

Always enable strict mode in your tsconfig.json:

\`\`\`json
{
  "compilerOptions": {
    "strict": true
  }
}
\`\`\`

## Discriminated Unions

Use discriminated unions for type-safe state management:

\`\`\`typescript
type Result<T> = 
  | { status: "success"; data: T }
  | { status: "error"; error: Error }
  | { status: "loading" };
\`\`\`

## Utility Types

Master TypeScript's built-in utility types like Partial, Required, Pick, Omit, and Record.

## Conclusion

TypeScript makes your code safer and more maintainable. These practices will help you write better TypeScript.`,
      excerpt: "A comprehensive guide to TypeScript best practices for 2026, covering strict mode, discriminated unions, and more.",
      published: true,
      authorId: bob.id,
      tags: [typescriptTag.id, javascriptTag.id],
    },
    {
      title: "Building REST APIs with Next.js Route Handlers",
      content: `Next.js Route Handlers provide a powerful way to build APIs.

## What are Route Handlers?

Route Handlers allow you to create API endpoints within your Next.js app using the file system routing.

\`\`\`typescript
// app/api/posts/route.ts
export async function GET() {
  const posts = await prisma.post.findMany();
  return Response.json(posts);
}

export async function POST(req: Request) {
  const body = await req.json();
  const post = await prisma.post.create({ data: body });
  return Response.json(post, { status: 201 });
}
\`\`\`

## Caching

Route Handlers are cached by default in Next.js. Use \`export const dynamic = 'force-dynamic'\` to opt out.

## Conclusion

Route Handlers are the recommended way to build APIs in Next.js.`,
      excerpt: "Learn how to build type-safe REST APIs using Next.js Route Handlers with Prisma.",
      published: true,
      authorId: alice.id,
      tags: [nextjsTag.id, nodejsTag.id, typescriptTag.id],
    },
    {
      title: "Introduction to Rust for JavaScript Developers",
      content: `Rust is a systems programming language that's gaining popularity among JavaScript developers.

## Why Rust?

- Memory safety without garbage collection
- Zero-cost abstractions
- Excellent performance
- Great tooling with Cargo

## Getting Started

Install Rust:
\`\`\`bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
\`\`\`

## Basic Syntax

\`\`\`rust
fn main() {
    println!("Hello, world!");
    
    let x = 42;
    let message = format!("The answer is {}", x);
    println!("{}", message);
}
\`\`\`

## Ownership

Rust's ownership model is its most unique feature. Every value has a single owner, and the compiler enforces this at compile time.

## Conclusion

Rust is worth learning, even for web developers. It will make you a better programmer.`,
      excerpt: "A beginner-friendly introduction to Rust programming language for developers coming from JavaScript.",
      published: true,
      authorId: bob.id,
      tags: [rustTag.id, javascriptTag.id],
    },
    {
      title: "DevOps Pipeline with GitHub Actions",
      content: `Automate your deployment with GitHub Actions.

## What is GitHub Actions?

GitHub Actions is a CI/CD platform that automates your build, test, and deployment pipeline.

## Basic Workflow

\`\`\`yaml
name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test
\`\`\`

## Conclusion

GitHub Actions makes CI/CD accessible for every project.`,
      excerpt: "Set up a complete CI/CD pipeline using GitHub Actions for your Next.js application.",
      published: true,
      authorId: charlie.id,
      tags: [devopsTag.id, nodejsTag.id],
    },
    {
      title: "Understanding React Server Components",
      content: `React Server Components are a new paradigm for building React applications.

## What are Server Components?

Server Components are React components that run on the server and send only their rendered output to the client.

## Benefits

- Reduced bundle size
- Direct database access
- Automatic code splitting
- Improved performance

## Example

\`\`\`typescript
// This is a Server Component
async function PostList() {
  const posts = await prisma.post.findMany();
  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
\`\`\`

## When to use Client Components

Use Client Components when you need:
- Event handlers (onClick, onChange)
- State and lifecycle effects
- Browser-only APIs

## Conclusion

Server Components are the default in Next.js 15. Use them whenever possible.`,
      excerpt: "Deep dive into React Server Components and how they work in Next.js 15.",
      published: true,
      authorId: alice.id,
      tags: [reactTag.id, nextjsTag.id],
    },
  ];

  for (const post of posts) {
    const created = await prisma.post.create({
      data: {
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
        published: post.published,
        authorId: post.authorId,
        tags: {
          create: post.tags.map(tagId => ({ tagId })),
        },
      },
    });

    const commenters = [alice, bob, charlie].filter(u => u.id !== post.authorId);
    await prisma.comment.create({
      data: {
        content: `Great post about ${post.title.toLowerCase()}! Really helpful insights.`,
        authorId: commenters[0].id,
        postId: created.id,
      },
    });

    if (commenters[1]) {
      await prisma.comment.create({
        data: {
          content: `I've been looking for a guide like this. Thanks for sharing!`,
          authorId: commenters[1].id,
          postId: created.id,
        },
      });
    }

    for (const user of [alice, bob, charlie].filter(u => u.id !== post.authorId).slice(0, 2)) {
      await prisma.like.create({
        data: {
          userId: user.id,
          postId: created.id,
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
