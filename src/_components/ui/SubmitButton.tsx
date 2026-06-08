"use client"

import { useFormStatus } from "react-dom"

interface SubmitButtonProps {
  children: React.ReactNode
  className?: string
  pendingText?: string
}

export function SubmitButton({ children, className = "", pendingText }: SubmitButtonProps) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-violet-600 focus:ring-offset-2 bg-violet-600 text-white hover:bg-violet-700 disabled:bg-violet-400 disabled:cursor-not-allowed px-4 py-2 text-sm ${className}`}
    >
      {pending ? (
        <>
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {pendingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  )
}
