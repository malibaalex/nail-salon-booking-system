"use client"

import { useServices } from "@/lib/context/api/services"
import { btn } from "./ui"

const Pagination = () => {
  const { page, pageSize, total, totalPages, setQuery } = useServices()

  if (total === 0) return null

  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col gap-3 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-center sm:text-left">
        Showing {from}–{to} of {total}
      </p>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setQuery({ page: page - 1 })}
          className={btn.ghost}
        >
          Previous
        </button>

        <span className="whitespace-nowrap tabular-nums">
          Page {page} of {Math.max(totalPages, 1)}
        </span>

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => setQuery({ page: page + 1 })}
          className={btn.ghost}
        >
          Next
        </button>
      </div>
    </nav>
  )
}

export default Pagination
