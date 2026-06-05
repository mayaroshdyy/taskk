import { auth } from "@/_lib/auth"
import { redirect, notFound } from "next/navigation"
import { getPostById } from "@/_lib/actions/posts"
import { EditPostForm } from "@/_components/posts/EditPostForm"
import type { Metadata } from "next"

interface EditPostPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: EditPostPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getPostById(id)

  if (!post) return { title: "Edit Post" }

  return {
    title: `Edit: ${post.title}`,
  }
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params
  const session = await auth()
  if (!session?.user) redirect("/login")

  const post = await getPostById(id)
  if (!post) notFound()

  if (post.authorId !== session.user.id) {
    redirect(`/posts/${id}`)
  }

  const postForForm = {
    ...post,
    tags: post.tags.map((pt) => pt.tag),
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Edit Post</h1>
      <EditPostForm post={postForForm as any} />
    </div>
  )
}
