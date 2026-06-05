import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Documentation",
}

const docPages: Record<string, { title: string; content: string }> = {
  "getting-started": {
    title: "Getting Started",
    content: `## Welcome to DevConnect

DevConnect is a community platform for developers to share knowledge, write technical articles, and connect with peers.

### Creating an Account

To get started, click the "Sign in" button in the top right corner and create your account. You can sign up with your email address.

### Your First Post

Once you're signed in, click "Create Post" from your dashboard to write your first article. Use the Markdown editor to format your content and add tags to help others discover your post.

### Profile Setup

Visit your Settings page to add a bio, profile picture, and choose a username. A complete profile helps you connect with other developers.`,
  },
  "writing-posts": {
    title: "Writing Posts",
    content: `## Writing Great Posts

Learn how to create engaging content that resonates with the developer community.

### Post Structure

- **Title**: Make it clear and descriptive
- **Excerpt**: A brief summary (optional but recommended)
- **Content**: Your main article content
- **Tags**: Add relevant tags for discoverability

### Best Practices

1. Write clear, concise introductions
2. Use code examples to illustrate your points
3. Include screenshots or diagrams when helpful
4. Break up long sections with headings
5. Proofread before publishing

### Tags

Tags help categorize your content. Choose tags that accurately describe your post's topic. Popular tags include JavaScript, TypeScript, React, Next.js, and CSS.`,
  },
  api: {
    title: "API Reference",
    content: `## API Reference

DevConnect provides a REST API for interacting with the platform programmatically.

### Authentication

All API requests require authentication using your session cookie or API key.

### Endpoints

#### Posts

- \`GET /api/posts\` - List all published posts
- \`GET /api/posts/[id]\` - Get a single post
- \`POST /api/posts\` - Create a new post
- \`PUT /api/posts/[id]\` - Update a post
- \`DELETE /api/posts/[id]\` - Delete a post

#### Comments

- \`GET /api/posts/[id]/comments\` - List comments on a post
- \`POST /api/posts/[id]/comments\` - Create a comment

#### Users

- \`GET /api/users/[id]\` - Get user profile
- \`PUT /api/users/[id]\` - Update user profile

### Rate Limiting

API requests are limited to 100 requests per minute per user.`,
  },
}

export function generateStaticParams() {
  return [
    { slug: undefined },
    { slug: ["getting-started"] },
    { slug: ["writing-posts"] },
    { slug: ["api"] },
  ]
}

interface DocsPageProps {
  params: Promise<{ slug?: string[] }>
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params

  const sidebarLinks = [
    { href: "/docs", label: "Overview" },
    { href: "/docs/getting-started", label: "Getting Started" },
    { href: "/docs/writing-posts", label: "Writing Posts" },
    { href: "/docs/api", label: "API Reference" },
  ]

  if (!slug || slug.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        <nav className="w-64 flex-shrink-0 hidden md:block">
          <div className="sticky top-20 space-y-1">
            <h3 className="text-sm font-semibold text-zinc-900 mb-3">Documentation</h3>
            {sidebarLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="flex-1 min-w-0 prose prose-zinc max-w-none">
          <h1>Documentation</h1>
          <p>
            Welcome to the DevConnect documentation. Choose a topic from the sidebar to get started.
          </p>
          <h2>Quick Links</h2>
          <ul>
            <li><Link href="/docs/getting-started">Getting Started</Link> - Learn how to join the community</li>
            <li><Link href="/docs/writing-posts">Writing Posts</Link> - Tips for creating great content</li>
            <li><Link href="/docs/api">API Reference</Link> - Integrate with DevConnect programmatically</li>
          </ul>
        </div>
      </div>
    )
  }

  const pageSlug = slug[0]
  const page = docPages[pageSlug]

  if (!page) {
    notFound()
  }

  function renderContent(content: string) {
    const lines = content.split("\n")
    const elements: React.ReactNode[] = []
    let i = 0

    while (i < lines.length) {
      const line = lines[i]

      if (line.startsWith("## ")) {
        elements.push(<h2 key={i} className="text-2xl font-bold text-zinc-900 mt-8 mb-4">{line.slice(3)}</h2>)
      } else if (line.startsWith("### ")) {
        elements.push(<h3 key={i} className="text-xl font-semibold text-zinc-900 mt-6 mb-2">{line.slice(4)}</h3>)
      } else if (line.startsWith("1. ")) {
        elements.push(<ol key={i} className="list-decimal pl-6 my-4 space-y-1"><li>{line.slice(3)}</li></ol>)
      } else if (line.startsWith("- **") && line.includes("**")) {
        const parts = line.split("**").filter(Boolean)
        if (parts.length >= 2) {
          elements.push(
            <div key={i} className="my-2">
              <strong className="font-semibold text-zinc-900">{parts[0]}</strong>
              <span className="text-zinc-700">{parts.slice(1).join("")}</span>
            </div>
          )
        }
      } else if (line.startsWith("- ")) {
        elements.push(<li key={i} className="ml-6 text-zinc-700">{line.slice(2)}</li>)
      } else if (line.startsWith("`") && line.endsWith("`") && line.includes(" - ")) {
        const match = line.match(/^`(.+)`\s*-\s*(.+)$/)
        if (match) {
          elements.push(
            <div key={i} className="flex items-start gap-3 py-1.5">
              <code className="bg-zinc-100 px-2 py-0.5 rounded text-sm font-mono text-zinc-800 flex-shrink-0">{match[1]}</code>
              <span className="text-sm text-zinc-600">{match[2]}</span>
            </div>
          )
        }
      } else if (line === "") {
        elements.push(<div key={i} className="h-2" />)
      } else {
        elements.push(<p key={i} className="my-2 text-zinc-700 leading-relaxed">{line}</p>)
      }

      i++
    }

    return elements
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
      <nav className="w-64 flex-shrink-0 hidden md:block">
        <div className="sticky top-20 space-y-1">
          <h3 className="text-sm font-semibold text-zinc-900 mb-3">Documentation</h3>
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <div className="flex-1 min-w-0">
        <div className="mb-6">
          <Link href="/docs" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
            &larr; Back to Documentation
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 mb-6">{page.title}</h1>
        <div className="prose prose-zinc max-w-none">
          {renderContent(page.content)}
        </div>
      </div>
    </div>
  )
}
