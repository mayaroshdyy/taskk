import Link from "next/link"
import { prisma } from "@/_lib/db"
import { PostCard } from "@/_components/posts/PostCard"
import { Button } from "@/_components/ui/Button"
import type { PostWithRelations } from "@/_types"

const features = [
  {
    title: "Write & Share",
    description: "Publish your technical articles, tutorials, and insights with our powerful editor.",
    icon: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10",
  },
  {
    title: "Connect with Developers",
    description: "Engage with a community of passionate developers through comments and discussions.",
    icon: "M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
  },
  {
    title: "Learn Together",
    description: "Discover new technologies and best practices from developers worldwide.",
    icon: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342",
  },
]

export default async function HomePage() {
  const result = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 6,
    include: {
      tags: { include: { tag: true } },
      author: { select: { id: true, name: true, username: true, image: true } },
      _count: { select: { comments: true, likes: true } },
    },
  })

  const recentPosts = result as unknown as PostWithRelations[]

  return (
    <div>
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight mb-4">
            DevConnect
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 max-w-2xl mx-auto mb-8">
            Where developers share ideas and grow together
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/feed">
              <Button size="lg">Explore Feed</Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="lg">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-zinc-900 text-center mb-12">
          Why DevConnect?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-zinc-200 bg-white p-6 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-lg bg-zinc-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-zinc-700" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="bg-white border-t border-zinc-200 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-zinc-900 mb-8">
              Recent Posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/feed">
                <Button variant="secondary">View All Posts</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4">
          Ready to join the community?
        </h2>
        <p className="text-zinc-600 mb-8">
          Start sharing your knowledge and connect with fellow developers.
        </p>
        <Link href="/login">
          <Button size="lg">Get Started Now</Button>
        </Link>
      </section>
    </div>
  )
}
