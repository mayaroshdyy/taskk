import { getCachedPost } from "@/_lib/cached-queries"
import { CommentList } from "@/_components/comments/CommentList"
import { CommentForm } from "@/_components/comments/CommentForm"
import { auth } from "@/_lib/auth"

export async function CommentSection({ postId }: { postId: string }) {
  const post = await getCachedPost(postId)
  const session = await auth()

  if (!post) return null

  return (
    <>
      {session?.user ? (
        <div className="mb-8">
          <CommentForm postId={postId} />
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
    </>
  )
}
