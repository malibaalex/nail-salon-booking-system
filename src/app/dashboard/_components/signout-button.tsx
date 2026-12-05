"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SignOutIcon } from "@phosphor-icons/react"
import { useAuth } from "@/lib/context/api"

type SignOutButtonProps = {
  compact?: boolean
}

const SignOutButton = ({ compact = false }: SignOutButtonProps) => {
  const { logout } = useAuth()
  const router = useRouter()
  const [pending, setPending] = useState(false)

  const handleClick = async () => {
    setPending(true)
    await logout()
    router.replace("/auth/login")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      aria-label={pending ? "Signing out" : "Sign out"}
      title="Sign out"
      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60"
    >
      <SignOutIcon size={19} weight="regular" />
      {compact ? (
        <span className="hidden lg:inline">
          {pending ? "Signing out…" : "Sign out"}
        </span>
      ) : pending ? (
        "Signing out…"
      ) : (
        "Sign out"
      )}
    </button>
  )
}

export default SignOutButton
