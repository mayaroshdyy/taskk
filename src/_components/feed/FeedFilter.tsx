"use client"

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { useCallback } from "react"

const tags = ["JavaScript", "TypeScript", "React", "Next.js", "CSS", "Node.js", "Python", "Rust"]
const sorts = [
  { value: "latest", label: "Latest" },
  { value: "popular", label: "Popular" },
  { value: "oldest", label: "Oldest" },
]

export function FeedFilter() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const currentTag = searchParams.get("tag") || ""
  const currentSort = searchParams.get("sort") || "latest"
  const currentSearch = searchParams.get("search") || ""

  const createQueryString = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      })
      return params.toString()
    },
    [searchParams]
  )

  function updateFilter(updates: Record<string, string | null>) {
    router.push(`${pathname}?${createQueryString(updates)}`)
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          placeholder="Search posts..."
          defaultValue={currentSearch}
          onChange={(e) => {
            if (e.target.value === "") {
              updateFilter({ search: null })
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              updateFilter({ search: (e.target as HTMLInputElement).value })
            }
          }}
          className="w-full rounded-lg border border-zinc-300 pl-10 pr-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => updateFilter({ tag: null })}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            !currentTag ? "bg-violet-600 text-white" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
          }`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => updateFilter({ tag: currentTag === tag ? null : tag })}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              currentTag === tag ? "bg-violet-600 text-white" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500">Sort by:</span>
        <select
          value={currentSort}
          onChange={(e) => updateFilter({ sort: e.target.value })}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-600"
        >
          {sorts.map((sort) => (
            <option key={sort.value} value={sort.value}>
              {sort.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
