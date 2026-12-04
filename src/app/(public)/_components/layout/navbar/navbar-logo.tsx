"use client"

import type { MouseEvent } from "react"
import Link from "next/link"

type NavbarLogoProps = {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: null) => void
}

const NavbarLogo = ({ onNavigate }: NavbarLogoProps) => (
  <Link
    href="/"
    onClick={(event) => onNavigate(event, null)}
    aria-label="Atelier Nails home"
    className="group flex w-fit flex-col items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
  >
    <span className="font-brand text-[27px] font-medium italic leading-[0.85] tracking-[-0.05em] text-brand transition-opacity duration-200 group-hover:opacity-80">
      atelier
    </span>

    <span className="mt-1.5 font-sans text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-foreground">
      Nail Studio
    </span>
  </Link>
)

export default NavbarLogo
