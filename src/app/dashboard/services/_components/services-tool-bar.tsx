"use client"

import { useServices } from "@/lib/context/api/services"
import { btn } from "./ui"

const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
] as const

const ServicesToolbar = ({ onCreate }: { onCreate: () => void }) => {
  const { query, setQuery } = useServices()
  const current = query.status ?? "all"

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div
        role="group"
        aria-label="Filter by status"
        className="inline-flex rounded-md border border-line bg-surface p-0.5"
      >
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={current === value}
            onClick={() => setQuery({ status: value })}
            className="h-8 rounded px-3 text-sm font-medium text-subtle transition-colors hover:text-foreground aria-pressed:bg-primary-tint aria-pressed:text-primary"
          >
            {label}
          </button>
        ))}
      </div>

      <button type="button" onClick={onCreate} className={btn.primary}>
        New service
      </button>
    </div>
  )
}

export default ServicesToolbar
