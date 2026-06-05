import { auth } from "@/_lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/_lib/db"
import { SettingsForm } from "./SettingsForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Settings",
}

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, username: true, bio: true, image: true },
  })

  if (!user) redirect("/login")

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Settings</h1>
      <SettingsForm user={user} />
    </div>
  )
}
