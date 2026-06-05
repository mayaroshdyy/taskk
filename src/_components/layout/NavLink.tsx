"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/_lib/utils"

interface NavLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  activeClassName?: string
}

export function NavLink({ href, children, className, activeClassName = "text-violet-600 font-medium" }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(href + "/")

  return (
    <Link
      href={href}
      className={cn(
        "transition-colors",
        isActive ? activeClassName : "text-zinc-600 hover:text-violet-600",
        className
      )}
    >
      {children}
    </Link>
  )
}
