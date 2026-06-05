import Link from "next/link"
import { Avatar } from "@/_components/ui/Avatar"
import { Badge } from "@/_components/ui/Badge"
import { formatDate, truncate } from "@/_lib/utils"
import type { PostWithRelations } from "@/_types"

interface PostCardProps {
  post: PostWithRelations
}

export function PostCard({ post }: PostCardProps) {
  const authorHref = `/users/${post.author.username ?? post.author.id}`

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:shadow-md hover:border-zinc-300">
      <div className="flex items-center gap-3 mb-4">
        <Link href={authorHref}>
          <Avatar
            src={post.author.image}
            alt={post.author.name || "Author"}
            size="sm"
            fallback={post.author.name}
          />
        </Link>
        <div>
          <Link
            href={authorHref}
            className="text-sm font-medium text-zinc-900 hover:text-violet-600 transition-colors"
          >
            {post.author.name || "Anonymous"}
          </Link>
          <p className="text-xs text-zinc-500">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-zinc-900 mb-2">
        <Link href={`/posts/${post.id}`} className="hover:text-violet-600 transition-colors">
          {post.title}
        </Link>
      </h2>

      {post.excerpt && (
        <p className="text-sm text-zinc-600 mb-4 line-clamp-2">{truncate(post.excerpt, 200)}</p>
      )}

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <Link key={tag.id} href={`/feed?tag=${encodeURIComponent(tag.name)}`}>
              <Badge variant="outline">{tag.name}</Badge>
            </Link>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-sm text-zinc-500">
        <span className="flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
          </svg>
          {post._count?.likes ?? 0}
        </span>
        <span className="flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
          </svg>
          {post._count?.comments ?? 0}
        </span>
      </div>
    </article>
  )
}
