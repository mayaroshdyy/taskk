import Link from "next/link"
import { Button } from "@/_components/ui/Button"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-6xl font-bold text-zinc-900 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-zinc-900 mb-2">Page Not Found</h2>
      <p className="text-zinc-600 mb-8 text-center max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  )
}
