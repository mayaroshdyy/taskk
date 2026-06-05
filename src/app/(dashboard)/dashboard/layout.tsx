import Link from "next/link"

export default function DashboardPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link href="/dashboard" className="hover:text-zinc-900 transition-colors">
          Dashboard
        </Link>
      </nav>
      {children}
    </div>
  )
}
