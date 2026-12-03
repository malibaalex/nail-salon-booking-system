"use client"

import { useState } from "react"
import { ApiError } from "@/lib/api"
import {
  AppointmentsProvider,
  useAppointments,
  type AppointmentFilter,
} from "@/lib/context/api/appointments"
import type { AdminAppointment } from "@/lib/types/appointment"

const FILTERS: { id: AppointmentFilter; label: string }[] = [
  { id: "PENDING", label: "Pending" },
  { id: "upcoming", label: "Upcoming" },
  { id: "ACCEPTED", label: "Accepted" },
  { id: "REJECTED", label: "Rejected" },
  { id: "all", label: "All" },
]

const STATUS_STYLE: Record<AdminAppointment["status"], string> = {
  PENDING: "bg-muted text-foreground",
  ACCEPTED: "bg-primary-tint text-primary",
  REJECTED: "bg-danger-tint text-danger",
}

const EMPTY_TEXT: Record<AppointmentFilter, string> = {
  PENDING: "No requests waiting for a decision.",
  upcoming: "No upcoming appointments.",
  ACCEPTED: "No accepted appointments.",
  REJECTED: "No rejected appointments.",
  all: "No appointments yet.",
}

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
})
const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: "short" })

const formatDate = (iso: string) => dateFormat.format(new Date(iso))
const formatTime = (iso: string) => timeFormat.format(new Date(iso))

const formatPrice = (price: string, currencyCode: string) => {
  const amount = Number(price)
  if (!Number.isFinite(amount)) return `${currencyCode} ${price}`
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 2,
  }).format(amount)
}

const AppointmentsView = () => {
  const {
    appointments,
    query,
    setQuery,
    page,
    totalPages,
    total,
    loading,
    initialized,
    error,
    refresh,
    accept,
    reject,
  } = useAppointments()

  const [busyId, setBusyId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const decide = async (
    appointment: AdminAppointment,
    action: typeof accept | typeof reject,
  ) => {
    setBusyId(appointment.id)
    setActionError(null)
    try {
      await action(appointment.id)
    } catch (err) {
      // 404 = gone, 409 = already decided or overlaps another appointment
      setActionError(
        err instanceof ApiError ? err.message : "Could not update appointment",
      )
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <header>
        <h1 className="text-xl font-semibold">Appointments</h1>
        <p className="text-sm text-subtle">
          Review booking requests and accept or reject them.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setQuery({ filter: f.id })}
            aria-pressed={query.filter === f.id}
            className="h-8 rounded-md border border-line px-3 text-sm text-subtle transition-colors hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary-tint aria-pressed:text-primary"
          >
            {f.label}
          </button>
        ))}
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="ml-auto h-8 rounded-md px-3 text-sm text-subtle transition-colors hover:bg-muted disabled:opacity-50"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {(error || actionError) && (
        <p
          role="alert"
          className="rounded-md border border-danger bg-danger-tint px-4 py-3 text-sm text-danger"
        >
          {actionError ?? error}
        </p>
      )}

      {!initialized ? (
        <p className="rounded-lg border border-line bg-surface p-8 text-center text-sm text-subtle">
          Loading appointments…
        </p>
      ) : appointments.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line-strong bg-surface p-10 text-center text-sm text-subtle">
          {EMPTY_TEXT[query.filter]}
        </p>
      ) : (
        <div
          className={`overflow-x-auto rounded-lg border border-line bg-surface transition-opacity ${
            loading ? "opacity-60" : ""
          }`}
        >
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs text-subtle">
              <tr>
                <th className="px-4 py-3 font-medium">When</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => {
                const pending = a.status === "PENDING"
                const busy = busyId === a.id
                return (
                  <tr
                    key={a.id}
                    className="border-b border-line align-top last:border-0"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium">{formatDate(a.startsAt)}</p>
                      <p className="text-xs text-subtle">
                        until {formatTime(a.endsAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{a.customerName}</p>
                      <p className="text-xs text-subtle">{a.customerPhone}</p>
                      {a.customerEmail && (
                        <p className="text-xs text-subtle">{a.customerEmail}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{a.service.name}</p>
                      <p className="text-xs text-subtle">
                        {a.service.durationMinutes} min,{" "}
                        {formatPrice(a.service.price, a.service.currencyCode)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[a.status]}`}
                      >
                        {a.status}
                      </span>
                      <p className="mt-1.5 font-mono text-xs text-subtle">
                        {a.reference}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      {pending && (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => decide(a, accept)}
                            className="h-8 rounded-md bg-primary px-3 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-50"
                          >
                            {busy ? "Working…" : "Accept"}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => decide(a, reject)}
                            className="h-8 rounded-md border border-line px-3 text-xs font-medium text-danger transition-colors hover:bg-danger-tint disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {initialized && totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-subtle">
          <span>
            Page {page} of {totalPages}, {total} total
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setQuery({ page: page - 1 })}
              className="h-8 rounded-md border border-line px-3 hover:bg-muted disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setQuery({ page: page + 1 })}
              className="h-8 rounded-md border border-line px-3 hover:bg-muted disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  )
}

const AppointmentsSection = () => (
  <AppointmentsProvider>
    <AppointmentsView />
  </AppointmentsProvider>
)

export default AppointmentsSection
