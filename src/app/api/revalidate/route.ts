import { revalidatePath, revalidateTag } from "next/cache"

const REVALIDATION_SECRET = process.env.REVALIDATION_SECRET ?? process.env.NEXTAUTH_SECRET

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { path, tag, secret } = body

    if (secret !== REVALIDATION_SECRET) {
      return Response.json({ error: "Invalid secret" }, { status: 401 })
    }

    if (path) {
      revalidatePath(path)
    }

    if (tag) {
      revalidateTag(tag, {})
    }

    return Response.json({
      revalidated: true,
      path: path ?? null,
      tag: tag ?? null,
      now: Date.now(),
    })
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 })
  }
}
