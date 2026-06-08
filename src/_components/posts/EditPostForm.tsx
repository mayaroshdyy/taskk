"use client"

import { useActionState } from "react"
import { useRouter } from "next/navigation"
import { updatePost } from "@/_lib/actions/posts"
import { postSchema } from "@/_lib/validations"
import { Input } from "@/_components/ui/Input"
import { Button } from "@/_components/ui/Button"
import { SubmitButton } from "@/_components/ui/SubmitButton"
import type { Post } from "@/_types"

interface EditPostFormProps {
  post: Post
}

const allTags = ["JavaScript", "TypeScript", "React", "Next.js", "CSS", "Node.js", "Python", "Rust"]

export function EditPostForm({ post }: EditPostFormProps) {
  const router = useRouter()

  const [state, formAction] = useActionState(async (prev: { error?: string; errors?: Record<string, string[]> } | null, formData: FormData) => {
    const rawTags = formData.getAll("tags").filter(Boolean) as string[]
    const data = {
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      excerpt: (formData.get("excerpt") as string) || undefined,
      published: formData.get("published") === "on",
      tags: rawTags,
    }

    const parsed = postSchema.safeParse(data)
    if (!parsed.success) {
      return { errors: parsed.error.flatten().fieldErrors }
    }

    try {
      await updatePost(post.id, parsed.data)
      router.push(`/posts/${post.id}`)
      return { success: true }
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Failed to update post" }
    }
  }, null)

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <Input
        id="title"
        name="title"
        label="Title"
        defaultValue={post.title}
        error={state?.errors?.title?.[0]}
      />

      <div className="space-y-1.5">
        <label htmlFor="excerpt" className="block text-sm font-medium text-zinc-700">
          Excerpt
        </label>
        <input
          id="excerpt"
          name="excerpt"
          defaultValue={post.excerpt ?? ""}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent"
          placeholder="Brief description of your post"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="content" className="block text-sm font-medium text-zinc-700">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          rows={16}
          defaultValue={post.content}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm font-mono placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent resize-y"
        />
        {state?.errors?.content?.[0] && (
          <p className="text-sm text-red-600">{state.errors.content[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-zinc-700">Tags</span>
        <div className="flex flex-wrap gap-3">
          {allTags.map((tag) => {
            const postTagNames = post.tags ? post.tags.map((t) => t.name) : []
            return (
              <label key={tag} className="flex items-center gap-1.5 text-sm text-zinc-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="tags"
                  value={tag}
                  defaultChecked={postTagNames.includes(tag)}
                  className="rounded border-zinc-300 text-zinc-900 focus:ring-violet-600"
                />
                {tag}
              </label>
            )
          })}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
        <input
          type="checkbox"
          name="published"
          defaultChecked={post.published}
          className="rounded border-zinc-300 text-zinc-900 focus:ring-violet-600"
        />
        Published
      </label>

      <div className="flex gap-3">
        <SubmitButton pendingText="Saving...">
          Save Changes
        </SubmitButton>
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
