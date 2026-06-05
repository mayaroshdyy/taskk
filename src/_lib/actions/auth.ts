"use server"

import { prisma } from "@/_lib/db"
import { signIn, signOut } from "@/_lib/auth"
import { loginSchema, registerSchema } from "@/_lib/validations"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

export async function loginAction(_prevState: unknown, formData: FormData) {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { error: "Invalid email or password" }
  }

  try {
    const result = await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    })

    if (typeof result === "string" && result.includes("error")) {
      return { error: "Invalid email or password" }
    }
  } catch {
    return { error: "Invalid email or password" }
  }

  redirect("/dashboard")
}

export async function registerAction(_prevState: unknown, formData: FormData) {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors }
  }

  const { name, email, username, password } = parsed.data

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  })
  if (existingUser) {
    return { error: { email: ["Email or username already taken"] } }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await prisma.user.create({
    data: { name, email, username, password: hashedPassword },
  })

  await signIn("credentials", { email, password, redirect: false })
  redirect("/dashboard")
}

export async function logoutAction() {
  await signOut({ redirect: false })
  redirect("/login")
}
