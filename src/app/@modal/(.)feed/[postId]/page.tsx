import { auth } from "@/_lib/auth"
import { getPostById } from "@/_lib/actions/posts"
import { PostDetail } from "@/_components/posts/PostDetail"
import { LikeButton } from "@/_components/posts/LikeButton"
import Link from "next/link"

interface InterceptedPostProps {
  params: Promise<{ postId: string }>
}

export default async function InterceptedPostPage({ params }: InterceptedPostProps) {
  const { postId } = await params
  const session = await auth()

  const post = await getPostById(postId)
  if (!post) return null

  const postWithRelations = {
    ...post,
    tags: post.tags.map((pt) => pt.tag),
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">Post Preview</h2>
          <Link
            href="/feed"
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors"
            aria-label="Close"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </Link>
        </div>

        <PostDetail post={postWithRelations as any} />

        <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4">
          <Link
            href={`/feed/${postId}`}
            className="text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors"
          >
            View full post &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}
