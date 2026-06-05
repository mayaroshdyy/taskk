import { prisma } from "@/_lib/db"
import { formatDate } from "@/_lib/utils"
import Link from "next/link"

export default async function ActivityDefault() {
  const [recentPosts, recentComments] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        createdAt: true,
        author: { select: { name: true, username: true } },
      },
    }),
    prisma.comment.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        content: true,
        createdAt: true,
        postId: true,
        author: { select: { name: true, username: true } },
      },
    }),
  ])

  return (
    <div className="bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              Recent Posts
            </h3>
            <div className="space-y-2">
              {recentPosts.length === 0 ? (
                <p className="text-sm text-zinc-400">No recent posts.</p>
              ) : (
                recentPosts.map((post) => (
                  <div key={post.id} className="text-sm">
                    <Link
                      href={`/posts/${post.id}`}
                      className="font-medium text-zinc-900 hover:text-zinc-600 transition-colors"
                    >
                      {post.title}
                    </Link>
                    <span className="text-zinc-400 mx-1">&middot;</span>
                    <span className="text-zinc-500">{post.author.name || "Anonymous"}</span>
                    <span className="text-zinc-300 mx-1">&middot;</span>
                    <span className="text-zinc-400 text-xs">{formatDate(post.createdAt)}</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
              Recent Comments
            </h3>
            <div className="space-y-2">
              {recentComments.length === 0 ? (
                <p className="text-sm text-zinc-400">No recent comments.</p>
              ) : (
                recentComments.map((comment) => (
                  <div key={comment.id} className="text-sm">
                    <Link
                      href={`/posts/${comment.postId}`}
                      className="text-zinc-700 hover:text-zinc-900 transition-colors"
                    >
                      {comment.content.length > 60
                        ? comment.content.slice(0, 60) + "..."
                        : comment.content}
                    </Link>
                    <span className="text-zinc-300 mx-1">&middot;</span>
                    <span className="text-zinc-500">{comment.author.name || "Anonymous"}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
