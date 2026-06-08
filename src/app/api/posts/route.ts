import { auth } from "@/_lib/auth"
import { prisma } from "@/_lib/db"
import { postSchema } from "@/_lib/validations"
import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const tag = searchParams.get("tag")
  const search = searchParams.get("search")
  const sort = searchParams.get("sort") as "latest" | "oldest" | "popular" | null
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10))
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") ?? "20", 10)))
  const skip = (page - 1) * limit

  const customHeader = request.headers.get("x-devconnect-source") ?? "direct"
  const cookieStore = await cookies()
  const preferredTag = cookieStore.get("preferred_tag")?.value ?? null

  const where: Record<string, unknown> = { published: true }

  if (tag) {
    where.tags = { some: { tag: { name: tag } } }
  }

  if (search) {
    where.OR = [
      { title: { contains: search } },
      { content: { contains: search } },
    ]
  }

  let orderBy: Record<string, unknown> = { createdAt: "desc" }
  if (sort === "oldest") orderBy = { createdAt: "asc" }
  else if (sort === "popular") orderBy = { likes: { _count: "desc" } }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        tags: { include: { tag: true } },
        author: { select: { id: true, name: true, username: true, image: true } },
        _count: { select: { comments: true, likes: true } },
      },
    }),
    prisma.post.count({ where }),
  ])

  const response = Response.json({
    posts,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    source: customHeader,
    preferredTag,
  })

  response.headers.set("X-Total-Count", String(total))
  response.headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=120")

  return response
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const parsed = postSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const { title, content, excerpt, published, tags } = parsed.data

  const tagIds = await Promise.all(
    tags.map(async (name) => {
      const tag = await prisma.tag.upsert({
        where: { name },
        update: {},
        create: { name },
      })
      return tag.id
    })
  )

  const post = await prisma.post.create({
    data: {
      title,
      content,
      excerpt,
      published,
      authorId: session.user.id,
      tags: {
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
    include: {
      tags: { include: { tag: true } },
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  })

  return Response.json(post, { status: 201 })
}
