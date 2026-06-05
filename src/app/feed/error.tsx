"use client"

import { Button } from "@/_components/ui/Button"

export default function FeedError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 flex flex-col items-center text-center">
      <h2 className="text-xl font-semibold text-zinc-900 mb-2">Something went wrong</h2>
      <p className="text-zinc-600 mb-6 max-w-md">
        {error.message || "Failed to load the feed. Please try again."}
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
