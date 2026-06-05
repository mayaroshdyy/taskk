"use client"

import { useOptimistic } from "react"
import { toggleLike } from "@/_lib/actions/likes"
import { useSession } from "next-auth/react"
import { cn } from "@/_lib/utils"

interface LikeButtonProps {
  postId: string
  initialLikes: number
  initialLiked: boolean
}

export function LikeButton({ postId, initialLikes, initialLiked }: LikeButtonProps) {
  const { data: session } = useSession()

  const [optimistic, setOptimistic] = useOptimistic(
    { likes: initialLikes, liked: initialLiked },
    (state) => ({
      likes: state.liked ? state.likes - 1 : state.likes + 1,
      liked: !state.liked,
    })
  )

  async function handleLike() {
    if (!session) return
    setOptimistic(null)
    try {
      await toggleLike(postId)
    } catch {
      // Error handled by revalidation from server action
    }
  }

  return (
    <button
      onClick={handleLike}
      disabled={!session}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm transition-colors",
        session ? "cursor-pointer" : "cursor-default opacity-60",
        optimistic.liked ? "text-red-600" : "text-zinc-500 hover:text-red-600"
      )}
      title={!session ? "Sign in to like" : optimistic.liked ? "Unlike" : "Like"}
    >
      <svg
        className="h-5 w-5"
        fill={optimistic.liked ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z"
        />
      </svg>
      {optimistic.likes}
    </button>
  )
}
