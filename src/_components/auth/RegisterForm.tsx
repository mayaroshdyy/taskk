"use client"

import { useActionState } from "react"
import { registerAction } from "@/_lib/actions/auth"
import { Input } from "@/_components/ui/Input"
import { Button } from "@/_components/ui/Button"
import Link from "next/link"

function flattenErrors(error: unknown): string | null {
  if (!error) return null
  if (typeof error === "string") return error
  if (typeof error === "object") {
    const msgs = Object.values(error as Record<string, string[]>).flat()
    return msgs.length ? msgs[0] : null
  }
  return null
}

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, null)

  const fieldErrors = state?.error && typeof state.error === "object" ? (state.error as Record<string, string[]>) : {}
  const generalError = flattenErrors(state?.error)

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="text-center mb-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold text-white mb-4">
          D
        </div>
        <h1 className="text-2xl font-bold text-zinc-900">Create an account</h1>
        <p className="text-sm text-zinc-500 mt-1">Join the DevConnect community</p>
      </div>

      <form action={formAction} className="space-y-4">
        {generalError && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {generalError}
          </div>
        )}

        <Input
          id="name"
          name="name"
          type="text"
          label="Full name"
          placeholder="John Doe"
          error={fieldErrors?.name?.[0]}
          required
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          error={fieldErrors?.email?.[0]}
          required
        />

        <Input
          id="username"
          name="username"
          type="text"
          label="Username"
          placeholder="johndoe"
          error={fieldErrors?.username?.[0]}
          required
        />

        <div className="space-y-1.5">
          <label htmlFor="password" className="block text-sm font-medium text-zinc-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent"
            placeholder="At least 8 characters"
            required
          />
          {fieldErrors?.password?.[0] && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.password[0]}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-zinc-700">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent"
            placeholder="Repeat your password"
            required
          />
          {fieldErrors?.confirmPassword?.[0] && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.confirmPassword[0]}</p>
          )}
        </div>

        <Button type="submit" className="w-full" loading={isPending}>
          {isPending ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-zinc-900 hover:text-violet-600">
          Sign in
        </Link>
      </p>
    </div>
  )
}
