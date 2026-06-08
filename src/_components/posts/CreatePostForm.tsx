"use client"

import { useActionState } from "react"
import { useRouter } from "next/navigation"
import { createPost } from "@/_lib/actions/posts"
import { postSchema } from "@/_lib/validations"
import { Input } from "@/_components/ui/Input"
import { Button } from "@/_components/ui/Button"
import { SubmitButton } from "@/_components/ui/SubmitButton"

export function CreatePostForm() {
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
      const post = await createPost(parsed.data)
      router.push(`/posts/${post.id}`)
      return { success: true }
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Failed to create post" }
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
        placeholder="Enter your post title"
        error={state?.errors?.title?.[0]}
      />

      <div className="space-y-1.5">
        <label htmlFor="excerpt" className="block text-sm font-medium text-zinc-700">
          Excerpt
        </label>
        <input
          id="excerpt"
          name="excerpt"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent"
          placeholder="Brief description of your post"
        />
        {state?.errors?.excerpt?.[0] && (
          <p className="text-sm text-red-600">{state.errors.excerpt[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="content" className="block text-sm font-medium text-zinc-700">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          rows={16}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm font-mono placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent resize-y"
          placeholder="Write your post content here..."
        />
        {state?.errors?.content?.[0] && (
          <p className="text-sm text-red-600">{state.errors.content[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-zinc-700">Tags</span>
        <div className="flex flex-wrap gap-3">
          {["JavaScript", "TypeScript", "React", "Next.js", "CSS", "Node.js", "Python", "Rust"].map((tag) => (
            <label key={tag} className="flex items-center gap-1.5 text-sm text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                name="tags"
                value={tag}
                className="rounded border-zinc-300 text-zinc-900 focus:ring-violet-600"
              />
              {tag}
            </label>
          ))}
        </div>
        {state?.errors?.tags?.[0] && (
          <p className="text-sm text-red-600">{state.errors.tags[0]}</p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-zinc-700 cursor-pointer">
        <input
          type="checkbox"
          name="published"
          className="rounded border-zinc-300 text-zinc-900 focus:ring-violet-600"
        />
        Publish immediately
      </label>

      <div className="flex gap-3">
        <SubmitButton pendingText="Creating...">
          Create Post
        </SubmitButton>
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
