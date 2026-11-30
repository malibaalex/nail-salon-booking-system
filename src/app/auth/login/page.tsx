"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/context/api"
import LoginForm from "./_components/login"

const LoginPage = () => {
  const { admin, initialized } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (initialized && admin) {
      router.replace("/dashboard")
    }
  }, [initialized, admin, router])

  if (!initialized || admin) {
    return (
      <div className="grid h-dvh place-items-center bg-background text-sm text-subtle">
        Loading…
      </div>
    )
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-background p-4">
      <div className="w-full max-w-sm rounded-lg border border-line bg-surface p-6">
        <LoginForm />
      </div>
    </main>
  )
}

export default LoginPage
