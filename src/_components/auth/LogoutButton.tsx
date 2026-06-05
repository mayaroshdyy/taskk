"use client"

import { useActionState } from "react"
import { logoutAction } from "@/_lib/actions/auth"
import { Button } from "@/_components/ui/Button"

export function LogoutButton() {
  const [, formAction, isPending] = useActionState(logoutAction, null)

  return (
    <form action={formAction}>
      <Button type="submit" variant="ghost" loading={isPending}>
        Sign out
      </Button>
    </form>
  )
}
