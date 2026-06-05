import { cn } from "@/_lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "outline"
  onClick?: () => void
  className?: string
}

export function Badge({ children, variant = "default", onClick, className }: BadgeProps) {
  if (onClick) {
    return (
      <button
        type="button"
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
          variant === "default"
            ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            : "border border-zinc-300 text-zinc-600 hover:bg-zinc-50",
          className
        )}
        onClick={onClick}
      >
        {children}
      </button>
    )
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default"
          ? "bg-zinc-100 text-zinc-700"
          : "border border-zinc-300 text-zinc-600",
        className
      )}
    >
      {children}
    </span>
  )
}
