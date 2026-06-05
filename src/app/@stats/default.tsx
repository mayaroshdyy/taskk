import { prisma } from "@/_lib/db"

export default async function StatsDefault() {
  const [totalPosts, totalUsers, totalComments] = await Promise.all([
    prisma.post.count({ where: { published: true } }),
    prisma.user.count(),
    prisma.comment.count(),
  ])

  const stats = [
    { label: "Published Posts", value: totalPosts },
    { label: "Community Members", value: totalUsers },
    { label: "Comments", value: totalComments },
  ]

  return (
    <div className="bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="text-sm font-medium text-zinc-900">{stat.value}</span>
              <span className="text-xs text-zinc-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
