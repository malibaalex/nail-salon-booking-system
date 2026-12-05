"use client"

import type { MouseEvent } from "react"
import Link from "next/link"

export const NAV_LINKS = [
  { id: "services", label: "Services", href: "/#services" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const

// Booking is a section, but its entry point is the "Book now" button (NavbarUser), not a link
export const BOOK_ID = "book"

export const SECTION_IDS: readonly string[] = [
  ...NAV_LINKS.map(({ id }) => id),
  BOOK_ID,
]

type NavbarLinksProps = {
  variant: "desktop" | "mobile"
  activeId: string | null
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"

const NavbarLinks = ({ variant, activeId, onNavigate }: NavbarLinksProps) => {
  const isDesktop = variant === "desktop"

  return (
    <ul
      className={isDesktop ? "hidden items-center md:flex md:gap-8" : undefined}
    >
      {NAV_LINKS.map(({ id, label, href }) => {
        const active = activeId === id

        const linkClass = isDesktop
          ? `rounded border-b-2 py-1 text-sm font-medium transition-colors duration-200 ${focusRing} ${
              active
                ? "border-primary text-primary"
                : "border-transparent text-subtle hover:text-foreground"
            }`
          : `block rounded py-4 text-sm font-medium transition-colors duration-200 ${focusRing} ${
              active ? "text-primary" : "text-foreground hover:text-primary"
            }`

        return (
          <li
            key={id}
            className={isDesktop ? undefined : "border-b border-line"}
          >
            <Link
              href={href}
              onClick={(event) => onNavigate(event, id)}
              aria-current={active ? "location" : undefined}
              className={linkClass}
            >
              {label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default NavbarLinks
