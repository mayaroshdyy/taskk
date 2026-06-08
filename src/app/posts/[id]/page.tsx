import { notFound } from "next/navigation"
import { auth } from "@/_lib/auth"
import { getCachedPost } from "@/_lib/cached-queries"
import { prisma } from "@/_lib/db"
import { PostDetail } from "@/_components/posts/PostDetail"
import { CommentSection } from "@/_components/comments/CommentSection"
import { LikeButton } from "@/_components/posts/LikeButton"
import { DeletePostButton } from "@/_components/posts/DeletePostButton"
import Link from "next/link"
import type { Metadata } from "next"
import { Suspense } from "react"

interface PostPageProps {
  params: Promise<{ id: string }>
}

export const dynamicParams = true

export async function generateStaticParams() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { id: true },
  })
  return posts.map((post) => ({ id: post.id }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getCachedPost(id)

  if (!post) return { title: "Post Not Found" }

  return {
    title: post.title,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params
  const session = await auth()

  const post = await getCachedPost(id)
  if (!post) notFound()

  const postWithRelations = {
    ...post,
    tags: post.tags.map((pt) => pt.tag),
  }

  const userId = session?.user?.id
  const isLiked = userId
    ? await prisma.like.findUnique({
        where: { userId_postId: { userId, postId: post.id } },
      }).then(Boolean)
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
        <Suspense
          fallback={
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-zinc-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 bg-zinc-200 rounded" />
                    <div className="h-3 w-full bg-zinc-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          }
        >
          <CommentSection postId={post.id} />
        </Suspense>
      </div>
    </div>
  )
}
