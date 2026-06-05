import { notFound } from "next/navigation"
import { auth } from "@/_lib/auth"
import { getPostById } from "@/_lib/actions/posts"
import { CommentList } from "@/_components/comments/CommentList"
import { CommentForm } from "@/_components/comments/CommentForm"
import Link from "next/link"
import type { Metadata } from "next"

interface CommentsPageProps {
  params: Promise<{ postId: string }>
}

export async function generateMetadata({ params }: CommentsPageProps): Promise<Metadata> {
  const { postId } = await params
  const post = await getPostById(postId)

  if (!post) return { title: "Comments" }

  return {
    title: `Comments: ${post.title}`,
  }
}

export default async function CommentsPage({ params }: CommentsPageProps) {
  const { postId } = await params
  const session = await auth()

  const post = await getPostById(postId)
  if (!post) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href={`/feed/${postId}`}
        className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors mb-6"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to post
      </Link>

      <h1 className="text-xl font-bold text-zinc-900 mb-2">Comments</h1>
      <p className="text-sm text-zinc-500 mb-8">
        Discussion on &ldquo;{post.title}&rdquo;
      </p>

      {session?.user ? (
        <div className="mb-8">
          <CommentForm postId={post.id} />
        </div>
      ) : (
        <div className="mb-8 rounded-lg bg-zinc-50 border border-zinc-200 p-4 text-center text-sm text-zinc-500">
          <a href="/login" className="font-medium text-zinc-900 hover:text-zinc-600">
            Sign in
          </a>{" "}
          to leave a comment.
        </div>
      )}

      <CommentList
        comments={post.comments as any}
        currentUserId={session?.user?.id ?? undefined}
      />
    </div>
  )
}
