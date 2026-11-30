"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "@/components/ui/theme-toggle"

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Book", href: "/book" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-surface">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid min-h-24 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12"
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          aria-label="Atelier Nails home"
          className="group flex w-fit shrink-0 flex-col items-center"
        >
          <span className="text-2xl font-semibold leading-none tracking-[0.14em] text-foreground transition-colors duration-200 sm:text-3xl">
            ATELIER<span className="text-accent">.</span>
          </span>

          <span className="mt-2 text-[10px] font-medium leading-none tracking-[0.38em] text-subtle sm:text-[11px]">
            NAIL STUDIO
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:gap-10 md:flex">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href)

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex py-3 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    active
                      ? "text-primary"
                      : "text-subtle hover:text-foreground"
                  }`}
                >
                  {label}

                  <span
                    className={`absolute bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center justify-self-end gap-3">
          <ThemeToggle />

          <Link
            href="/book"
            className="hidden items-center justify-center gap-3 border border-primary bg-primary px-5 py-3 text-[12px] font-semibold tracking-[0.08em] text-on-primary transition-all duration-200 hover:bg-primary-hover hover:border-primary-hover active:scale-[0.98] md:inline-flex"
          >
            BOOK AN APPOINTMENT
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid size-10 place-items-center border border-line text-foreground transition-colors hover:bg-muted md:hidden"
          >
            <span className="flex flex-col gap-[5px]">
              <span
                className={`h-0.5 w-5 bg-current transition-transform duration-200 ${
                  menuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-5 bg-current transition-transform duration-200 ${
                  menuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`grid overflow-hidden border-t border-line bg-surface transition-[grid-template-rows,opacity] duration-300 md:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-6 pt-4 sm:px-8">
            <ul className="flex flex-col">
              {NAV_LINKS.map(({ label, href }, index) => {
                const active = isActive(href)

                return (
                  <li key={href} className="border-b border-line">
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-4 text-sm font-medium tracking-wide transition-colors ${
                        active
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="text-[10px] tracking-wider text-subtle">
                          0{index + 1}
                        </span>
                        {label}
                      </span>

                      <span aria-hidden="true" className="text-subtle">
                        ↗
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <Link
              href="/book"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex w-full items-center justify-center gap-3 bg-primary px-5 py-4 text-xs font-semibold tracking-[0.1em] text-on-primary transition-colors hover:bg-primary-hover"
            >
              BOOK AN APPOINTMENT
              <span aria-hidden="true">↗</span>
            </Link>

            <p className="mt-5 text-center text-[10px] tracking-[0.3em] text-subtle">
              YOUR MOMENT OF BEAUTY
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
