"use server"

import { prisma } from "@/_lib/db"
import { auth } from "@/_lib/auth"
import { revalidatePath } from "next/cache"

export async function toggleLike(postId: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await prisma.like.findUnique({
    where: { userId_postId: { userId: session.user.id, postId } },
  })

  if (existing) {
    await prisma.like.delete({
      where: { userId_postId: { userId: session.user.id, postId } },
    })
  } else {
    const post = await prisma.post.findUnique({ where: { id: postId } })
    if (!post) throw new Error("Post not found")

    await prisma.like.create({
      data: { userId: session.user.id, postId },
    })
  }

  revalidatePath(`/posts/${postId}`)
  return { liked: !existing }
}
