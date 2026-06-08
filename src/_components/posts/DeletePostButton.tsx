"use client"

import { useActionState, useState } from "react"
import { deletePost } from "@/_lib/actions/posts"
import { Button } from "@/_components/ui/Button"
import { SubmitButton } from "@/_components/ui/SubmitButton"
import { Modal } from "@/_components/ui/Modal"

interface DeletePostButtonProps {
  postId: string
}

export function DeletePostButton({ postId }: DeletePostButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false)

  const [state, formAction] = useActionState(async () => {
    try {
      await deletePost(postId)
      return { success: true }
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Failed to delete post" }
    }
  }, null)

  return (
    <>
      <Button variant="danger" size="sm" onClick={() => setShowConfirm(true)}>
        Delete
      </Button>

      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)} title="Delete Post">
        <p className="text-sm text-zinc-600 mb-6">
          Are you sure you want to delete this post? This action cannot be undone.
        </p>
        {state?.error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {state.error}
          </div>
        )}
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setShowConfirm(false)}>
            Cancel
          </Button>
          <form action={formAction}>
            <SubmitButton pendingText="Deleting...">
              Delete
            </SubmitButton>
          </form>
        </div>
      </Modal>
    </>
  )
}
