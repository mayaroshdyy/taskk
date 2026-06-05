import { auth } from "@/_lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/_lib/db"
import { UserStats } from "@/_components/users/UserStats"
import { PostList } from "@/_components/posts/PostList"
import type { Metadata } from "next"
import type { PostWithRelations } from "@/_types"

export const metadata: Metadata = {
  title: "Dashboard",
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const userId = session.user.id

  const [postCount, commentCount, likesReceived, recentPosts] = await Promise.all([
    prisma.post.count({ where: { authorId: userId } }),
    prisma.comment.count({ where: { authorId: userId } }),
    prisma.like.count({ where: { post: { authorId: userId } } }),
    prisma.post.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: {
        tags: { include: { tag: true } },
        author: { select: { id: true, name: true, username: true, image: true } },
        _count: { select: { comments: true, likes: true } },
      },
    }),
  ])

  const posts = recentPosts as unknown as PostWithRelations[]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">
          Welcome back, {session.user.name || "Developer"}
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Here&apos;s an overview of your activity on DevConnect.
        </p>
      </div>

      <UserStats
        totalPosts={postCount}
        totalComments={commentCount}
        totalLikesReceived={likesReceived}
      />

      <div>
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Recent Posts</h2>
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
            <p className="text-zinc-500">You haven&apos;t created any posts yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
