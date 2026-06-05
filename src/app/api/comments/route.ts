import { auth } from "@/_lib/auth"
import { prisma } from "@/_lib/db"
import { commentSchema } from "@/_lib/validations"
import type { NextRequest } from "next/server"

export async function GET(request: NextRequest) {
  const postId = request.nextUrl.searchParams.get("postId")
  if (!postId) {
    return Response.json({ error: "postId query parameter is required" }, { status: 400 })
  }

  const comments = await prisma.comment.findMany({
    where: { postId },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
    },
    orderBy: { createdAt: "desc" },
  })

  return Response.json(comments)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { postId, content } = body

  if (!postId) {
    return Response.json({ error: "postId is required" }, { status: 400 })
  }

  const parsed = commentSchema.safeParse({ content })
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const post = await prisma.post.findUnique({ where: { id: postId } })
  if (!post) {
    return Response.json({ error: "Post not found" }, { status: 404 })
  }

  const comment = await prisma.comment.create({
    data: {
      content: parsed.data.content,
      authorId: session.user.id,
      postId,
    },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  })

  return Response.json(comment, { status: 201 })
}
