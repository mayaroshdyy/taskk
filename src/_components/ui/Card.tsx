import { cn } from "@/_lib/utils"
import { HTMLAttributes } from "react"

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "interactive" | "bordered"
}

const variantStyles = {
  default: "bg-white rounded-xl shadow-sm border border-zinc-200",
  interactive: "bg-white rounded-xl shadow-sm border border-zinc-200 hover:shadow-md hover:border-zinc-300 transition-all cursor-pointer",
  bordered: "bg-white rounded-xl border-2 border-zinc-100",
}

export function Card({ className, variant = "default", children, ...props }: CardProps) {
  return (
    <div className={cn(variantStyles[variant], "p-6", className)} {...props}>
      {children}
    </div>
  )
}
