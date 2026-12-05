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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="group"
        aria-label="Filter by status"
        className="flex max-w-full items-center gap-1 overflow-x-auto rounded-md border border-line bg-surface p-1"
      >
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={current === value}
            onClick={() => setQuery({ status: value })}
            className="h-9 shrink-0 rounded px-4 text-sm font-medium text-subtle transition-colors hover:text-foreground aria-pressed:bg-primary-tint aria-pressed:text-primary"
          >
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onCreate}
        className={`${btn.primary} w-full sm:w-auto`}
      >
        New service
      </button>
    </div>
  )
}

export default ServicesToolbar
