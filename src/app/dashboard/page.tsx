"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/context/api"
import { Grid } from "@/components/ui/icons"
import ThemeToggle from "@/components/ui/theme-toggle"
import AppointmentsSection from "./appointments/appointments-section"
import ChangePasswordDialog from "./_components/change-password-dialog"
import OverviewSection from "./_components/over-view-section"
import SignOutButton from "./_components/signout-button"
import ServicesSection from "./services/services-section"

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

const NAV = [
  { id: "overview", label: "Overview", icon: Grid },
  { id: "appointments", label: "Appointments", icon: Grid }, // swap for your own icon
  { id: "services", label: "Services", icon: Grid }, // swap for your own icon
] as const

type View = (typeof NAV)[number]["id"]

const DashboardPage = () => {
  const { admin, initialized } = useAuth()
  const router = useRouter()
  const [view, setView] = useState<View>("overview")

  useEffect(() => {
    if (initialized && !admin) {
      router.replace("/auth/login")
    }
  }, [initialized, admin, router])

  if (!initialized || !admin) {
    return (
      <div className="grid h-dvh max-h-dvh place-items-center overflow-hidden bg-background text-sm text-subtle">
        Loading…
      </div>
    )
  }

  return (
    <div className="grid min-h-dvh bg-background text-foreground md:h-dvh md:max-h-dvh md:grid-cols-[240px_minmax(0,1fr)] md:overflow-hidden">
      <aside className="flex flex-wrap items-center gap-3 border-b border-line bg-surface p-3 md:h-full md:flex-col md:flex-nowrap md:items-stretch md:gap-6 md:border-r md:border-b-0 md:px-4 md:py-5">
        <Link
          href="/"
          aria-label="Atelier Nails home"
          className="flex w-fit shrink-0 flex-col items-center px-2"
        >
          <span className="text-xl font-semibold leading-none tracking-[0.14em] text-foreground">
            ATELIER<span className="text-accent">.</span>
          </span>
          <span className="mt-1.5 text-[9px] font-medium leading-none tracking-[0.38em] text-subtle">
            NAIL STUDIO
          </span>
        </Link>

        <nav aria-label="Main" className="flex gap-1 md:grid">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              aria-current={view === id ? "page" : undefined}
              className="flex h-9 items-center gap-2.5 rounded-md px-3 text-sm font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary-tint aria-[current=page]:text-primary"
            >
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:mt-auto md:ml-0 md:grid">
          <ChangePasswordDialog />
          <SignOutButton />
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-col md:h-full md:overflow-hidden">
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 md:px-6">
          <span className="text-sm font-medium text-subtle">Admin</span>
          <div className="flex min-w-0 items-center gap-2.5 text-sm">
            <ThemeToggle />
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-on-primary"
            >
              {initials(admin.fullName)}
            </span>
            <span className="truncate font-medium text-foreground">
              {admin.fullName}
            </span>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto grid w-full max-w-[1200px] gap-6">
            {view === "services" ? (
              <ServicesSection />
            ) : view === "appointments" ? (
              <AppointmentsSection />
            ) : (
              <OverviewSection />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardPage
