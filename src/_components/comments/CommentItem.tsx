"use client"

import { useActionState } from "react"
import { deleteComment } from "@/_lib/actions/comments"
import { formatDate } from "@/_lib/utils"
import { Avatar } from "@/_components/ui/Avatar"
import { Button } from "@/_components/ui/Button"
import type { Comment } from "@/_types"

interface CommentItemProps {
  comment: Comment & { author: { id: string; name: string | null; username: string | null; image: string | null } }
  isAuthor?: boolean
}

export function CommentItem({ comment, isAuthor }: CommentItemProps) {
  const [state, formAction, isPending] = useActionState(async () => {
    try {
      await deleteComment(comment.id)
      return { success: true }
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Failed to delete comment" }
    }
  }, null)

  return (
    <div className="flex gap-3 py-4">
      <Avatar
        src={comment.author.image}
        alt={comment.author.name || "User"}
        size="sm"
        fallback={comment.author.name}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-zinc-900">
            {comment.author.name || "Anonymous"}
          </span>
          <span className="text-xs text-zinc-400">{formatDate(comment.createdAt)}</span>
        </div>
        <p className="text-sm text-zinc-700 whitespace-pre-wrap">{comment.content}</p>
        {state?.error && (
          <p className="mt-1 text-xs text-red-600">{state.error}</p>
        )}
        {isAuthor && (
          <div className="mt-2">
            <form action={formAction}>
              <Button type="submit" variant="ghost" size="sm" loading={isPending}>
                Delete
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
