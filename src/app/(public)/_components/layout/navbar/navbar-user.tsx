"use client"

import type { MouseEvent } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "@/components/ui/theme-toggle"
import Button from "@/components/ui/button"
import { useAuth } from "@/lib/context/api"
import { BOOK_ID } from "./navbar-links"

type NavbarUserProps = {
  variant: "header" | "drawer"
  activeId: string | null
  onSelect: () => void
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void
}

const NavbarUser = ({
  variant,
  activeId,
  onSelect,
  onNavigate,
}: NavbarUserProps) => {
  const pathname = usePathname()
  const { admin } = useAuth()

  const dashboardActive = pathname.startsWith("/dashboard")

  if (variant === "drawer") {
    if (!admin) return null

    return (
      <div className="border-b border-line">
        <Link
          href="/dashboard"
          onClick={onSelect}
          aria-current={dashboardActive ? "page" : undefined}
          className={`block rounded py-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            dashboardActive
              ? "text-primary"
              : "text-foreground hover:text-primary"
          }`}
        >
          Dashboard
        </Link>
      </div>
    )
  }

  return (
    <>
      {admin && (
        <Link
          href="/dashboard"
          onClick={onSelect}
          aria-current={dashboardActive ? "page" : undefined}
          className={`hidden rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:block ${
            dashboardActive
              ? "bg-muted text-primary"
              : "text-subtle hover:bg-muted hover:text-foreground"
          }`}
        >
          Dashboard
        </Link>
      )}

      <ThemeToggle />

      <Link
        href={`/#${BOOK_ID}`}
        onClick={(event) => onNavigate(event, BOOK_ID)}
        aria-current={activeId === BOOK_ID ? "location" : undefined}
      >
        <Button size="md">Book now</Button>
      </Link>
    </>
  )
}

export default NavbarUser
