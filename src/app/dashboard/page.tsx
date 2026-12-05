"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/context/api"
import ThemeToggle from "@/components/ui/theme-toggle"

import AppointmentsSection from "./appointments/appointments-section"
import ServicesSection from "./services/services-section"
import OverviewSection from "./_components/over-view-section"

import ChangePasswordDialog from "./_components/change-password-dialog"
import SignOutButton from "./_components/signout-button"

import {
  DesktopNavigation,
  TabletNavigation,
  MobileNavigation,
  type View,
} from "./_components/dashboard-navigation"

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
      <div className="grid min-h-dvh place-items-center bg-background text-sm text-subtle">
        Loading…
      </div>
    )
  }

  const currentLabel =
    view === "appointments"
      ? "Bookings"
      : view === "services"
        ? "Services"
        : "Overview"

  return (
    <div className="min-h-dvh bg-background text-foreground lg:grid lg:h-dvh lg:min-h-0 lg:grid-cols-[224px_minmax(0,1fr)] lg:overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden min-h-0 border-r border-line bg-surface px-4 py-6 lg:flex lg:flex-col">
        <Link
          href="/"
          aria-label="Atelier Nails home"
          className="mb-10 flex w-fit shrink-0 flex-col px-2"
        >
          <span className="text-xl font-semibold leading-none tracking-[0.14em]">
            ATELIER<span className="text-accent">.</span>
          </span>
          <span className="mt-1.5 text-[9px] font-medium tracking-[0.38em] text-subtle">
            NAIL STUDIO
          </span>
        </Link>

        <DesktopNavigation view={view} setView={setView} />
      </aside>

      {/* Workspace */}
      <div className="flex min-w-0 flex-col lg:h-dvh lg:min-h-0">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 md:px-5 lg:h-14 lg:px-6">
          <Link
            href="/"
            aria-label="Atelier Nails home"
            className="flex shrink-0 flex-col lg:hidden"
          >
            <span className="text-base font-semibold leading-none tracking-[0.12em]">
              ATELIER<span className="text-accent">.</span>
            </span>
            <span className="mt-1 text-[8px] font-medium tracking-[0.3em] text-subtle">
              NAIL STUDIO
            </span>
          </Link>

          <TabletNavigation view={view} setView={setView} />

          <span className="hidden text-sm font-semibold text-foreground lg:block">
            {currentLabel}
          </span>

          <div className="ml-auto flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <ChangePasswordDialog compact />
            <SignOutButton compact />
          </div>
        </header>

        {/* Natural page scrolling on mobile/tablet.
            One bounded scroll area on desktop. */}
        <main className="min-w-0 flex-1 px-4 py-5 pb-28 md:px-6 md:py-6 md:pb-24 lg:min-h-0 lg:overflow-y-auto lg:pb-8">
          <div className="mx-auto w-full max-w-[1200px]">
            {view === "services" ? (
              <ServicesSection />
            ) : view === "appointments" ? (
              <AppointmentsSection />
            ) : (
              <OverviewSection />
            )}
          </div>
        </main>

        <MobileNavigation view={view} setView={setView} />
      </div>
    </div>
  )
}

export default DashboardPage
