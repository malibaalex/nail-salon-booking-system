"use client"

import {
  SquaresFourIcon,
  CalendarCheckIcon,
  ScissorsIcon,
} from "@phosphor-icons/react"

const NAV = [
  { id: "overview", label: "Overview", icon: SquaresFourIcon },
  { id: "appointments", label: "Bookings", icon: CalendarCheckIcon },
  { id: "services", label: "Services", icon: ScissorsIcon },
] as const

export type View = (typeof NAV)[number]["id"]

type Props = {
  view: View
  setView: (view: View) => void
}

export const DesktopNavigation = ({ view, setView }: Props) => (
  <nav aria-label="Dashboard navigation" className="grid gap-1">
    {NAV.map(({ id, label, icon: Icon }) => (
      <button
        key={id}
        type="button"
        onClick={() => setView(id)}
        aria-current={view === id ? "page" : undefined}
        className="flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary-tint aria-[current=page]:text-primary"
      >
        <Icon size={20} weight={view === id ? "fill" : "regular"} />
        {label}
      </button>
    ))}
  </nav>
)

export const TabletNavigation = ({ view, setView }: Props) => (
  <nav
    aria-label="Dashboard navigation"
    className="hidden items-center gap-1 md:flex lg:hidden"
  >
    {NAV.map(({ id, label, icon: Icon }) => (
      <button
        key={id}
        type="button"
        onClick={() => setView(id)}
        aria-current={view === id ? "page" : undefined}
        className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary-tint aria-[current=page]:text-primary"
      >
        <Icon size={19} weight={view === id ? "fill" : "regular"} />
        {label}
      </button>
    ))}
  </nav>
)

export const MobileNavigation = ({ view, setView }: Props) => (
  <nav
    aria-label="Dashboard navigation"
    className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
  >
    <div className="mx-auto grid h-16 max-w-lg grid-cols-3">
      {NAV.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => setView(id)}
          aria-current={view === id ? "page" : undefined}
          className="flex min-h-11 flex-col items-center justify-center gap-1 text-subtle transition-colors aria-[current=page]:text-primary"
        >
          <Icon size={22} weight={view === id ? "fill" : "regular"} />
          <span className="text-[11px] font-medium">{label}</span>
        </button>
      ))}
    </div>
  </nav>
)
