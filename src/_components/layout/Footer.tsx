import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-violet-600 text-xs font-bold text-white">
              D
            </div>
            <span className="text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} DevConnect. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="https://github.com" className="text-sm text-zinc-500 hover:text-violet-600 transition-colors">
              GitHub
            </Link>
            <Link href="https://twitter.com" className="text-sm text-zinc-500 hover:text-violet-600 transition-colors">
              Twitter
            </Link>
            <Link href="/docs" className="text-sm text-zinc-500 hover:text-violet-600 transition-colors">
              Docs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
