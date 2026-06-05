import { Avatar } from "@/_components/ui/Avatar"
import { formatDate } from "@/_lib/utils"
import type { User } from "@/_types"

interface UserProfileProps {
  user: User & {
    bio: string | null
    username: string | null
    _count: {
      posts: number
      comments: number
      likes: number
    }
  }
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-8">
      <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-6">
        <Avatar
          src={user.image}
          alt={user.name || "User"}
          size="lg"
          fallback={user.name}
          className="flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-zinc-900">
            {user.name || "Anonymous"}
          </h1>
          {user.username && (
            <p className="text-sm text-zinc-500">@{user.username}</p>
          )}
          {user.bio && (
            <p className="mt-2 text-sm text-zinc-600">{user.bio}</p>
          )}
          <p className="mt-2 text-xs text-zinc-400">
            Joined {formatDate(user.createdAt)}
          </p>
        </div>
        <div className="flex gap-6 sm:flex-shrink-0">
          <div className="text-center">
            <p className="text-xl font-bold text-zinc-900">{user._count.posts}</p>
            <p className="text-xs text-zinc-500">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-zinc-900">{user._count.comments}</p>
            <p className="text-xs text-zinc-500">Comments</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-zinc-900">{user._count.likes}</p>
            <p className="text-xs text-zinc-500">Likes</p>
          </div>
        </div>
      </div>
    </div>
  )
}
