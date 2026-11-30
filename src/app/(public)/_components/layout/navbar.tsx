"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "@/components/ui/theme-toggle"
import { useAuth } from "@/lib/context/api"

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Book", href: "/book" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { admin } = useAuth()

  const close = () => setMenuOpen(false)
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          onClick={close}
          aria-label="Atelier Nails home"
          className="flex w-fit flex-col"
        >
          <span className="text-2xl font-semibold leading-none tracking-[0.14em] text-foreground">
            ATELIER<span className="text-accent">.</span>
          </span>
          <span className="mt-1.5 text-[10px] font-medium leading-none tracking-[0.38em] text-subtle">
            NAIL STUDIO
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b py-1 text-sm transition-colors ${
                    active
                      ? "border-accent text-foreground"
                      : "border-transparent text-subtle hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-3">
          <ThemeToggle />

          {admin && (
            <Link
              href="/dashboard"
              className="hidden items-center gap-2 text-sm text-subtle transition-colors hover:text-foreground md:flex"
            >
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-on-primary"
              >
                {initials(admin.fullName)}
              </span>
              Dashboard
            </Link>
          )}

          <Link
            href="/book"
            className="hidden bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover md:inline-block"
          >
            Book now
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-10 place-items-center border border-line text-foreground transition-colors hover:bg-muted md:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={`h-0.5 w-5 bg-current transition-transform ${
                  menuOpen ? "translate-y-1 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-5 bg-current transition-transform ${
                  menuOpen ? "-translate-y-1 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-surface px-5 pb-6 pt-2 sm:px-8 md:hidden"
        >
          <ul>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href} className="border-b border-line">
                <Link
                  href={href}
                  onClick={close}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`block py-4 text-sm font-medium ${
                    isActive(href) ? "text-primary" : "text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}

            {admin && (
              <li className="border-b border-line">
                <Link
                  href="/dashboard"
                  onClick={close}
                  className="flex items-center gap-3 py-4 text-sm font-medium text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-on-primary"
                  >
                    {initials(admin.fullName)}
                  </span>
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          <Link
            href="/book"
            onClick={close}
            className="mt-5 block bg-primary py-3.5 text-center text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
          >
            Book now
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
