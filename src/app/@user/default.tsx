import { auth } from "@/_lib/auth"
import Link from "next/link"

export default async function UserSlot() {
  const session = await auth()

  if (session?.user) {
    return (
      <div className="bg-violet-50 border-b border-violet-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-violet-900">
            Welcome back, <span className="font-semibold">{session.user.name ?? session.user.email}</span>
          </p>
          <Link
            href="/posts/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700 transition-colors"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Write a Post
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <p className="text-sm text-white font-medium">
          Join a community of developers sharing knowledge and growing together.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-50 transition-colors"
        >
          Sign up free &rarr;
        </Link>
      </div>
    </div>
  )
}
