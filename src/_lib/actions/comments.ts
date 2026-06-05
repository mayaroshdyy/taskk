"use server"

import { prisma } from "@/_lib/db"
import { auth } from "@/_lib/auth"
import { commentSchema, type CommentInput } from "@/_lib/validations"
import { revalidatePath } from "next/cache"

export async function createComment(postId: string, data: CommentInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const parsed = commentSchema.safeParse(data)
  if (!parsed.success) throw new Error(parsed.error.issues[0].message)

  const post = await prisma.post.findUnique({ where: { id: postId } })
  if (!post) throw new Error("Post not found")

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

  revalidatePath(`/posts/${postId}`)
  return comment
}

export async function deleteComment(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const comment = await prisma.comment.findUnique({ where: { id } })
  if (!comment) throw new Error("Comment not found")
  if (comment.authorId !== session.user.id) throw new Error("Forbidden")

  await prisma.comment.delete({ where: { id } })

  revalidatePath(`/posts/${comment.postId}`)
}
