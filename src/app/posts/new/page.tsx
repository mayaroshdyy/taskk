import { auth } from "@/_lib/auth"
import { redirect } from "next/navigation"
import { CreatePostForm } from "@/_components/posts/CreatePostForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Create Post",
}

export default async function CreatePostPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Create a New Post</h1>
      <CreatePostForm />
    </div>
  )
}
