import { getPosts } from "@/_lib/actions/posts"
import { FeedFilter } from "@/_components/feed/FeedFilter"
import { PostList } from "@/_components/posts/PostList"
import type { Metadata } from "next"
import type { PostWithRelations } from "@/_types"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Feed",
}

interface FeedPageProps {
  searchParams: Promise<Record<string, string>>
}

export default async function FeedPage({ searchParams }: FeedPageProps) {
  const params = await searchParams
  const tag = params.tag
  const search = params.search
  const sort = (params.sort as "latest" | "oldest" | "popular") || "latest"

  const result = await getPosts({ tag, search, sort, limit: 20 })
  const posts = result.posts as unknown as PostWithRelations[]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Feed</h1>
      <div className="mb-8">
        <FeedFilter />
      </div>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-300 mb-4" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <h3 className="text-lg font-medium text-zinc-900 mb-1">No posts found</h3>
          <p className="text-sm text-zinc-500">
            {search
              ? `No results for "${search}". Try a different search term.`
              : tag
                ? `No posts tagged with "${tag}".`
                : "No posts have been published yet."}
          </p>
        </div>
      )}
    </div>
  )
}
