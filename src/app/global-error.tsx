"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Something went wrong!</h1>
          <p className="text-zinc-600 mb-8">
            {error.message || "An unexpected error occurred. Please try again."}
          </p>
          <button
            onClick={reset}
            className="inline-flex items-center justify-center rounded-lg bg-violet-600 px-6 py-2 text-sm font-medium text-white hover:bg-violet-700 transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
