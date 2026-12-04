"use client"

import { useEffect, useRef, useState } from "react"
import type { MouseEvent, RefObject } from "react"
import { usePathname } from "next/navigation"
import { ListIcon, XIcon } from "@phosphor-icons/react"

import NavbarLinks, { SECTION_IDS } from "./navbar-links"
import NavbarLogo from "./navbar-logo"
import NavbarUser from "./navbar-user"

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"

const useActiveSection = (
  enabled: boolean,
  navRef: RefObject<HTMLElement | null>,
) => {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    const navHeight = navRef.current?.offsetHeight ?? 60
    const visible = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.add(entry.target.id)
          } else {
            visible.delete(entry.target.id)
          }
        })

        const topmost = elements
          .filter((element) => visible.has(element.id))
          .sort(
            (a, b) =>
              a.getBoundingClientRect().top - b.getBoundingClientRect().top,
          )[0]

        setActiveId(topmost?.id ?? null)
      },
      {
        rootMargin: `-${navHeight}px 0px -55% 0px`,
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [enabled, navRef])

  return enabled ? activeId : null
}

const Navbar = () => {
  const pathname = usePathname()

  const [openPath, setOpenPath] = useState<string | null>(null)

  const menuOpen = openPath === pathname
  const isHome = pathname === "/"

  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const activeId = useActiveSection(isHome, navRef)

  const close = () => setOpenPath(null)

  const scrollToSection = (id: string | null, forceInstant = false) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const behavior: ScrollBehavior =
      reduceMotion || forceInstant ? "auto" : "smooth"

    if (!id) {
      window.scrollTo({ top: 0, behavior })
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    const offset = navRef.current?.offsetHeight ?? 0

    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior,
    })
  }

  const handleNavigate = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string | null,
  ) => {
    close()

    if (!isHome) return
    if (event.defaultPrevented || event.button !== 0) return

    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    if (id && !document.getElementById(id)) return

    event.preventDefault()

    if (id) {
      window.history.pushState(null, "", `/#${id}`)
    } else {
      window.history.replaceState(null, "", "/")
    }

    requestAnimationFrame(() => scrollToSection(id))
  }

  // Handle arriving at a section through a URL hash.
  useEffect(() => {
    if (!isHome) return

    const scrollToHash = () => {
      const id = window.location.hash.slice(1)

      if (id) {
        requestAnimationFrame(() => scrollToSection(id, true))
      }
    }

    scrollToHash()

    window.addEventListener("hashchange", scrollToHash)

    return () => {
      window.removeEventListener("hashchange", scrollToHash)
    }
  }, [isHome])

  // Lock background scrolling while the drawer is open.
  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        close()
        toggleRef.current?.focus()
        return
      }

      if (event.key !== "Tab") return

      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )

      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/90 backdrop-blur-xl">
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <NavbarLogo onNavigate={handleNavigate} />

          <NavbarLinks
            variant="desktop"
            activeId={activeId}
            onNavigate={handleNavigate}
          />

          <div className="flex items-center justify-self-end gap-1.5 sm:gap-2 md:justify-self-end">
            <NavbarUser
              variant="header"
              activeId={activeId}
              onSelect={close}
              onNavigate={handleNavigate}
            />

            <button
              ref={toggleRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setOpenPath(menuOpen ? null : pathname)}
              className={`flex size-9 items-center justify-center rounded-lg text-subtle transition-colors duration-200 hover:bg-muted hover:text-foreground md:hidden ${focusRing}`}
            >
              {menuOpen ? <XIcon size={20} /> : <ListIcon size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-[60] bg-foreground/30 transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile drawer */}
      <div
        ref={drawerRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={menuOpen ? "true" : undefined}
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(288px,85vw)] flex-col border-l border-line bg-surface shadow-xl transition-[transform,visibility] duration-300 md:hidden ${
          menuOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line px-5">
          <span className="font-serif text-lg font-medium tracking-tight text-foreground">
            Menu<span className="text-accent">.</span>
          </span>

          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={close}
            className={`flex size-9 items-center justify-center rounded-lg text-subtle transition-colors duration-200 hover:bg-muted hover:text-foreground ${focusRing}`}
          >
            <XIcon size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6">
          <NavbarUser
            variant="drawer"
            activeId={activeId}
            onSelect={close}
            onNavigate={handleNavigate}
          />

          <NavbarLinks
            variant="mobile"
            activeId={activeId}
            onNavigate={handleNavigate}
          />
        </div>
      </div>
    </>
  )
}

export default Navbar
