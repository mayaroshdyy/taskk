import { cache } from "react"
import { prisma } from "@/_lib/db"

export const getCachedPost = cache(async (id: string) => {
  return prisma.post.findUnique({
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
})
