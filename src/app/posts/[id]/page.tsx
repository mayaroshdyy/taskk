import { notFound } from "next/navigation"
import { auth } from "@/_lib/auth"
import { getPostById } from "@/_lib/actions/posts"
import { PostDetail } from "@/_components/posts/PostDetail"
import { CommentList } from "@/_components/comments/CommentList"
import { CommentForm } from "@/_components/comments/CommentForm"
import { LikeButton } from "@/_components/posts/LikeButton"
import { DeletePostButton } from "@/_components/posts/DeletePostButton"
import Link from "next/link"
import type { Metadata } from "next"

interface PostPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getPostById(id)

  if (!post) return { title: "Post Not Found" }

  return {
    title: post.title,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params
  const session = await auth()

  const post = await getPostById(id)
  if (!post) notFound()

  const postWithRelations = {
    ...post,
    tags: post.tags.map((pt) => pt.tag),
  }

  const userId = session?.user?.id
  const isLiked = userId
    ? await import("@/_lib/db").then(({ prisma }) =>
        prisma.like.findUnique({
          where: { userId_postId: { userId, postId: post.id } },
        }).then(Boolean)
      )
    : false

  const isAuthor = session?.user?.id === post.authorId

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {isAuthor && (
        <div className="max-w-3xl mx-auto mb-6 flex items-center gap-3">
          <Link href={`/posts/${post.id}/edit`}>
            <span className="inline-flex items-center rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer">
              Edit Post
            </span>
          </Link>
          <DeletePostButton postId={post.id} />
        </div>
      )}

      <PostDetail post={postWithRelations as any} />

      <div className="max-w-3xl mx-auto mt-6">
        <LikeButton
          postId={post.id}
          initialLikes={post._count?.likes ?? 0}
          initialLiked={isLiked}
        />
      </div>

      <div className="max-w-3xl mx-auto mt-10 border-t border-zinc-200 pt-8">
        <h2 className="text-lg font-semibold text-zinc-900 mb-6">
          Comments ({post._count?.comments ?? 0})
        </h2>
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
    </div>
  )
}
