import { auth } from "@/_lib/auth"
import { redirect } from "next/navigation"
import { LoginForm } from "@/_components/auth/LoginForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Login",
}

export default async function LoginPage() {
  const session = await auth()
  if (session?.user) redirect("/dashboard")

  return <LoginForm />
}
