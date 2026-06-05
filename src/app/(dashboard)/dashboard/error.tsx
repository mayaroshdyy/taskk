"use client"

import { Button } from "@/_components/ui/Button"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <h2 className="text-xl font-semibold text-zinc-900 mb-2">Dashboard Error</h2>
      <p className="text-zinc-600 mb-6 max-w-md">
        {error.message || "Something went wrong loading your dashboard."}
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
