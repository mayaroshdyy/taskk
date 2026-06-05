"use client"

import { useActionState } from "react"
import { createComment } from "@/_lib/actions/comments"
import { Button } from "@/_components/ui/Button"

interface CommentFormProps {
  postId: string
}

export function CommentForm({ postId }: CommentFormProps) {
  const [state, formAction, isPending] = useActionState(async (prev: { error?: string; success?: boolean } | null, formData: FormData) => {
    const content = formData.get("content") as string
    try {
      await createComment(postId, { content })
      return { success: true }
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Failed to add comment" }
    }
  }, null)

  return (
    <form action={formAction} className="space-y-3">
      {state?.error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      <textarea
        name="content"
        rows={3}
        placeholder="Write a comment..."
        className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent resize-none"
        required
      />
      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={isPending}>
          {isPending ? "Posting..." : "Post Comment"}
        </Button>
      </div>
    </form>
  )
}
