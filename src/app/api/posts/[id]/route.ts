import { auth } from "@/_lib/auth"
import { prisma } from "@/_lib/db"
import { postSchema } from "@/_lib/validations"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const accept = request.headers.get("accept") ?? ""
  if (accept.includes("text/html")) {
    return NextResponse.redirect(new URL(`/posts/${id}`, request.url))
  }

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      tags: { include: { tag: true } },
      author: { select: { id: true, name: true, username: true, image: true, bio: true } },
      comments: {
        include: {
          author: { select: { id: true, name: true, username: true, image: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      _count: { select: { comments: true, likes: true } },
    },
  })

  if (!post) {
    return Response.json({ error: "Post not found" }, { status: 404 })
  }

  return Response.json(post)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) {
    return Response.json({ error: "Post not found" }, { status: 404 })
  }
  if (existing.authorId !== session.user.id) {
    return Response.json({ error: "Forbidden" }, { status: 403 })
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

  await prisma.postTag.deleteMany({ where: { postId: id } })

  const post = await prisma.post.update({
    where: { id },
    data: {
      title,
      content,
      excerpt,
      published,
      tags: {
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
    include: {
      tags: { include: { tag: true } },
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  })

  return Response.json(post)
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) {
    return Response.json({ error: "Post not found" }, { status: 404 })
  }
  if (existing.authorId !== session.user.id) {
    return Response.json({ error: "Forbidden" }, { status: 403 })
  }

  await prisma.post.delete({ where: { id } })

  return Response.json({ success: true })
}
