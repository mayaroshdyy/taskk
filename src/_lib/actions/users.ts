"use server"

import { prisma } from "@/_lib/db"
import { auth } from "@/_lib/auth"
import { userSettingsSchema, type UserSettingsInput } from "@/_lib/validations"
import { revalidatePath } from "next/cache"

export async function getUserProfile(usernameOrId: string) {
  const user = await prisma.user.findFirst({
    where: {
      OR: [{ username: usernameOrId }, { id: usernameOrId }],
    },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      bio: true,
      image: true,
      createdAt: true,
      posts: {
        orderBy: { createdAt: "desc" },
        take: 20,
        include: {
          tags: { include: { tag: true } },
          _count: { select: { comments: true, likes: true } },
        },
      },
      _count: {
        select: {
          posts: true,
          comments: true,
          likes: true,
        },
      },
    },
  })

  return user
}

export async function updateUserSettings(data: UserSettingsInput) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const parsed = userSettingsSchema.safeParse(data)
  if (!parsed.success) throw new Error(parsed.error.issues[0].message)

  const updateData: Record<string, string> = {}
  if (parsed.data.name !== undefined) updateData.name = parsed.data.name
  if (parsed.data.bio !== undefined) updateData.bio = parsed.data.bio
  if (parsed.data.image !== undefined) updateData.image = parsed.data.image

  if (parsed.data.username !== undefined) {
    const existing = await prisma.user.findUnique({
      where: { username: parsed.data.username },
    })
    if (existing && existing.id !== session.user.id) {
      throw new Error("Username already taken")
    }
    updateData.username = parsed.data.username
  }

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: updateData,
    select: {
      id: true,
      name: true,
      username: true,
      bio: true,
      image: true,
    },
  })

  revalidatePath("/settings")
  revalidatePath(`/users/${user.username ?? user.id}`)
  return user
}
