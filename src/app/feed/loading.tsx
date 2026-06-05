import { PostCardSkeleton } from "@/_components/ui/Skeleton"

export default function FeedLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="h-8 w-24 bg-zinc-200 rounded animate-pulse mb-6" />
      <div className="h-20 bg-zinc-200 rounded-xl animate-pulse mb-8" />
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
