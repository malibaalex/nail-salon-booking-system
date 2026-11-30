"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/context/api"

const SignOutButton = () => {
  const { logout } = useAuth()
  const router = useRouter()
  const [pending, setPending] = useState(false)

  const handleClick = async () => {
    setPending(true)
    // logout() clears admin locally even if the request fails
    await logout()
    router.replace("/auth/login")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="inline-flex h-8 items-center justify-center rounded-md px-2.5 text-xs font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60"
    >
      {pending ? "Signing out…" : "Sign out"}
    </button>
  )
}

export default SignOutButton
