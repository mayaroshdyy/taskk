"use client"

import { useActionState } from "react"
import { updateUserSettings } from "@/_lib/actions/users"
import { Input } from "@/_components/ui/Input"
import { Button } from "@/_components/ui/Button"

interface SettingsFormProps {
  user: {
    id: string
    name: string | null
    email: string | null
    username: string | null
    bio: string | null
    image: string | null
  }
}

export function SettingsForm({ user }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prev: { error?: string; success?: boolean } | null, formData: FormData) => {
      const data = {
        name: formData.get("name") as string,
        username: formData.get("username") as string,
        bio: (formData.get("bio") as string) || undefined,
        image: (formData.get("image") as string) || undefined,
      }

      try {
        await updateUserSettings(data)
        return { success: true }
      } catch (e) {
        return { error: e instanceof Error ? e.message : "Failed to update settings" }
      }
    },
    null
  )

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      {state?.success && (
        <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-700">
          Settings updated successfully.
        </div>
      )}

      <Input
        id="name"
        name="name"
        label="Name"
        defaultValue={user.name || ""}
        placeholder="Your display name"
      />

      <Input
        id="username"
        name="username"
        label="Username"
        defaultValue={user.username || ""}
        placeholder="your-username"
      />

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={user.email || ""}
          disabled
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-500 cursor-not-allowed"
        />
        <p className="text-xs text-zinc-400">Email cannot be changed.</p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="bio" className="block text-sm font-medium text-zinc-700">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          defaultValue={user.bio || ""}
          placeholder="Tell us about yourself"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent resize-none"
        />
      </div>

      <Input
        id="image"
        name="image"
        label="Profile Image URL"
        defaultValue={user.image || ""}
        placeholder="https://example.com/avatar.jpg"
      />

      <div className="flex gap-3">
        <Button type="submit" loading={isPending}>
          {isPending ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </form>
  )
}
