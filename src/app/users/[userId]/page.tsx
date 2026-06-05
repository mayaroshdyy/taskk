import { notFound } from "next/navigation"
import { getUserProfile } from "@/_lib/actions/users"
import { UserProfile } from "@/_components/users/UserProfile"
import { PostList } from "@/_components/posts/PostList"
import type { Metadata } from "next"
import type { PostWithRelations } from "@/_types"

interface UserProfilePageProps {
  params: Promise<{ userId: string }>
}

export async function generateMetadata({ params }: UserProfilePageProps): Promise<Metadata> {
  const { userId } = await params
  const user = await getUserProfile(userId)

  if (!user) return { title: "User Not Found" }

  return {
    title: user.name || "User Profile",
  }
}

export default async function UserProfilePage({ params }: UserProfilePageProps) {
  const { userId } = await params
  const user = await getUserProfile(userId)

  if (!user) notFound()

  const posts = user.posts as unknown as PostWithRelations[]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <UserProfile user={user as any} />

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Published Posts</h2>
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
            <p className="text-zinc-500">No posts yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
