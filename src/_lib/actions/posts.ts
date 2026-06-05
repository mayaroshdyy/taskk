"use server"

import { prisma } from "@/_lib/db"
import { auth } from "@/_lib/auth"
import { postSchema, type PostInput } from "@/_lib/validations"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export interface FeedFilters {
  tag?: string
  search?: string
  sort?: "latest" | "oldest" | "popular"
  page?: number
  limit?: number
}

export async function createPost(data: PostInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const parsed = postSchema.safeParse(data)
  if (!parsed.success) throw new Error(parsed.error.issues[0].message)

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

  revalidatePath("/feed")
  revalidatePath("/dashboard")
  return post
}

export async function updatePost(id: string, data: PostInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) throw new Error("Post not found")
  if (existing.authorId !== session.user.id) throw new Error("Forbidden")

  const parsed = postSchema.safeParse(data)
  if (!parsed.success) throw new Error(parsed.error.issues[0].message)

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

  revalidatePath("/feed")
  revalidatePath(`/posts/${id}`)
  return post
}

export async function deletePost(id: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) throw new Error("Post not found")
  if (existing.authorId !== session.user.id) throw new Error("Forbidden")

  await prisma.post.delete({ where: { id } })

  revalidatePath("/feed")
  revalidatePath("/dashboard")
  redirect("/feed")
}

export async function getPosts(filters?: FeedFilters) {
  const page = filters?.page ?? 1
  const limit = filters?.limit ?? 20
  const skip = (page - 1) * limit

  const where: Record<string, unknown> = { published: true }

  if (filters?.tag) {
    where.tags = { some: { tag: { name: filters.tag } } }
  }

  if (filters?.search) {
    where.OR = [
      { title: { contains: filters.search } },
      { content: { contains: filters.search } },
    ]
  }

  let orderBy: Record<string, unknown> = { createdAt: "desc" }
  if (filters?.sort === "oldest") {
    orderBy = { createdAt: "asc" }
  } else if (filters?.sort === "popular") {
    orderBy = { likes: { _count: "desc" } }
  }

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

  return {
    posts,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  }
}

export async function getPostById(id: string) {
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

  return post
}
