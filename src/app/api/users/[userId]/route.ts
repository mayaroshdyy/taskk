import { auth } from "@/_lib/auth"
import { prisma } from "@/_lib/db"
import { userSettingsSchema } from "@/_lib/validations"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params

  const user = await prisma.user.findFirst({
    where: {
      OR: [{ id: userId }, { username: userId }],
    },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      bio: true,
      image: true,
      createdAt: true,
      _count: {
        select: {
          posts: true,
          comments: true,
          likes: true,
        },
      },
    },
  })

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 })
  }

  return Response.json(user)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params

  const session = await auth()
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (session.user.id !== userId) {
    return Response.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const parsed = userSettingsSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  }

  const updateData: Record<string, string> = {}
  if (parsed.data.name !== undefined) updateData.name = parsed.data.name
  if (parsed.data.bio !== undefined) updateData.bio = parsed.data.bio
  if (parsed.data.image !== undefined) updateData.image = parsed.data.image

  if (parsed.data.username !== undefined) {
    const existing = await prisma.user.findUnique({
      where: { username: parsed.data.username },
    })
    if (existing && existing.id !== session.user.id) {
      return Response.json({ error: "Username already taken" }, { status: 409 })
    }
    updateData.username = parsed.data.username
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: {
      id: true,
      name: true,
      username: true,
      bio: true,
      image: true,
    },
  })

  return Response.json(user)
}
