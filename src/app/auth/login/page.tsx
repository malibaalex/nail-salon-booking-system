"use client"

import { useEffect } from "react"
import Link from "next/link"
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
      <main className="grid min-h-dvh place-items-center bg-background">
        <span className="size-6 animate-spin rounded-full border-2 border-muted border-t-primary" />
      </main>
    )
  }

  return (
    <main className="grid min-h-dvh bg-background lg:min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-[#211A38] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-[#6f62ff]/20 blur-3xl"
        />

        <Link
          href="/"
          aria-label="Atelier Nails home"
          className="relative z-10 flex w-fit flex-col items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="font-brand text-[38px] font-medium italic leading-[0.85] tracking-[-0.045em] text-[#E9DDF8]">
            atelier
          </span>
          <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
            Nail Studio
          </span>
        </Link>

        <div className="relative z-10 max-w-md">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
            Studio management
          </p>

          <h1 className="font-brand text-5xl font-medium leading-[1.08] tracking-[-0.025em] xl:text-6xl">
            Your studio, beautifully organized.
          </h1>
        </div>

        <span className="relative z-10 text-[10px] uppercase tracking-[0.16em] text-white/50">
          Atelier Nails
        </span>
      </aside>

      {/* Login area */}
      <section className="flex min-h-dvh flex-col px-6 py-5 sm:px-10 sm:py-7 lg:min-h-0 lg:justify-center lg:px-12 xl:px-20">
        <header className="flex items-center justify-between lg:hidden">
          <Link
            href="/"
            aria-label="Atelier Nails home"
            className="flex w-fit flex-col items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="font-brand text-[28px] font-medium italic leading-[0.85] tracking-[-0.045em] text-brand">
              atelier
            </span>
            <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground">
              Nail Studio
            </span>
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
            Admin
          </span>{" "}
        </header>

        <div className="flex flex-1 items-center justify-center py-7 sm:py-9 lg:flex-none lg:py-0">
          <div className="w-full max-w-[400px]">
            <LoginForm />
          </div>
        </div>

        <footer className="pt-2 text-center lg:pt-0">
          <Link
            href="/"
            className="text-xs font-medium text-subtle transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Back to website
          </Link>
        </footer>
      </section>
    </main>
  )
}

export default LoginPage
