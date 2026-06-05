import { notFound } from "next/navigation"
import { auth } from "@/_lib/auth"
import { getPostById } from "@/_lib/actions/posts"
import { PostDetail } from "@/_components/posts/PostDetail"
import { CommentList } from "@/_components/comments/CommentList"
import { CommentForm } from "@/_components/comments/CommentForm"
import { LikeButton } from "@/_components/posts/LikeButton"
import Link from "next/link"
import type { Metadata } from "next"

interface UserPostPageProps {
  params: Promise<{ userId: string; postId: string }>
}

export async function generateMetadata({ params }: UserPostPageProps): Promise<Metadata> {
  const { postId } = await params
  const post = await getPostById(postId)

  if (!post) return { title: "Post Not Found" }

  return {
    title: post.title,
  }
}

export default async function UserPostPage({ params }: UserPostPageProps) {
  const { userId, postId } = await params
  const session = await auth()

  const post = await getPostById(postId)
  if (!post) notFound()

  const postWithRelations = {
    ...post,
    tags: post.tags.map((pt) => pt.tag),
  }

  const sessionUserId = session?.user?.id
  const isLiked = sessionUserId
    ? await import("@/_lib/db").then(({ prisma }) =>
        prisma.like.findUnique({
          where: { userId_postId: { userId: sessionUserId, postId: post.id } },
        }).then(Boolean)
      )
    : false

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href={`/users/${userId}`}
        className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors mb-6"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to profile
      </Link>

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
