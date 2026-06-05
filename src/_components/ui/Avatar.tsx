"use client"

import { cn, getInitials } from "@/_lib/utils"
import Image from "next/image"
import { useState } from "react"

interface AvatarProps {
  src?: string | null
  alt: string
  size?: "sm" | "md" | "lg"
  fallback?: string | null
  className?: string
}

const sizeMap = {
  sm: { size: 32, classes: "w-8 h-8 text-xs" },
  md: { size: 40, classes: "w-10 h-10 text-sm" },
  lg: { size: 64, classes: "w-16 h-16 text-lg" },
}

export function Avatar({ src, alt, size = "md", fallback, className }: AvatarProps) {
  const [error, setError] = useState(false)
  const { size: pxSize, classes } = sizeMap[size]
  const showImage = src && !error

  if (!showImage) {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-zinc-200 font-medium text-zinc-600",
          classes,
          className
        )}
      >
        {getInitials(fallback || alt)}
      </div>
    )
  }

  return (
    <div className={cn("relative inline-flex overflow-hidden rounded-full", classes, className)}>
      <Image
        src={src}
        alt={alt}
        width={pxSize}
        height={pxSize}
        className="object-cover"
        onError={() => setError(true)}
      />
    </div>
  )
}
