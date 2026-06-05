import { auth } from "@/_lib/auth"
import { prisma } from "@/_lib/db"

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { postId } = await request.json()
  if (!postId) {
    return Response.json({ error: "postId is required" }, { status: 400 })
  }

  const post = await prisma.post.findUnique({ where: { id: postId } })
  if (!post) {
    return Response.json({ error: "Post not found" }, { status: 404 })
  }

  const existing = await prisma.like.findUnique({
    where: { userId_postId: { userId: session.user.id, postId } },
  })

  if (existing) {
    await prisma.like.delete({
      where: { userId_postId: { userId: session.user.id, postId } },
    })
    return Response.json({ liked: false, postId })
  }

  await prisma.like.create({
    data: { userId: session.user.id, postId },
  })

  return Response.json({ liked: true, postId })
}
