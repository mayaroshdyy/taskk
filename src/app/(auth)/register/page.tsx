import { auth } from "@/_lib/auth"
import { redirect } from "next/navigation"
import { RegisterForm } from "@/_components/auth/RegisterForm"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign Up",
}

export default async function RegisterPage() {
  const session = await auth()
  if (session?.user) redirect("/dashboard")

  return <RegisterForm />
}
