"use client"

import type { MouseEvent } from "react"
import { usePathname } from "next/navigation"

import NavbarLogo from "./navbar/navbar-logo"
import NavbarLinks from "./navbar/navbar-links"
import HeroBookButton from "../ui/hero-btn-book"

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth"

const date = new Date().getFullYear()

const Footer = () => {
  const pathname = usePathname()
  const isHome = pathname === "/"

  const handleNavigate = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string | null,
  ) => {
    if (!isHome) return

    event.preventDefault()

    if (!id) {
      window.history.replaceState(null, "", "/")
      window.scrollTo({ top: 0, behavior: scrollBehavior() })
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    window.history.pushState(null, "", `/#${id}`)

    const offset =
      document.querySelector("header nav")?.getBoundingClientRect().height ?? 0

    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: scrollBehavior(),
    })
  }

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-9 py-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-col items-start gap-4">
            <NavbarLogo onNavigate={handleNavigate} />

            <p className="max-w-xs text-sm leading-6 text-subtle">
              A moment for yourself. A little beauty in the details.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <NavbarLinks
              variant="desktop"
              activeId={null}
              onNavigate={handleNavigate}
            />

            <HeroBookButton />
          </div>
        </div>

        <div className="border-t border-line py-5 text-xs text-subtle">
          <p>&copy; {date} Atelier Nails. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
