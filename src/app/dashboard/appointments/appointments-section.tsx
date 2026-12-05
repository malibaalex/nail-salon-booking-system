"use client"

import { useState } from "react"
import { ApiError } from "@/lib/api"
import {
  AppointmentsProvider,
  useAppointments,
  type AppointmentFilter,
} from "@/lib/context/api/appointments"
import type { AdminAppointment } from "@/lib/types/appointment"
import { btn } from "../services/_components/ui"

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
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
})

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
})

const formatDate = (iso: string) => dateFormat.format(new Date(iso))
const formatTime = (iso: string) => timeFormat.format(new Date(iso))

const formatPrice = (price: string, currencyCode: string) => {
  const amount = Number(price)

  if (!Number.isFinite(amount)) return `${currencyCode} ${price}`

  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(amount)
  } catch {
    return `${currencyCode} ${price}`
  }
}

const StatusBadge = ({ status }: { status: AdminAppointment["status"] }) => (
  <span
    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
      STATUS_STYLE[status]
    }`}
  >
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
)

type DecisionActionsProps = {
  busy: boolean
  onAccept: () => void
  onReject: () => void
  compact?: boolean
}

const DecisionActions = ({
  busy,
  onAccept,
  onReject,
  compact = false,
}: DecisionActionsProps) => (
  <div className={`flex items-center gap-2 ${compact ? "" : "w-full"}`}>
    <button
      type="button"
      disabled={busy}
      onClick={onAccept}
      className={`${btn.primary} ${
        compact ? "h-8 px-3 text-xs" : "min-h-10 flex-1"
      }`}
    >
      {busy ? "Saving…" : "Accept"}
    </button>

    <button
      type="button"
      disabled={busy}
      onClick={onReject}
      className={`${btn.danger} ${
        compact ? "h-8 px-3 text-xs" : "min-h-10 flex-1"
      }`}
    >
      Reject
    </button>
  </div>
)

type AppointmentCardProps = {
  appointment: AdminAppointment
  busy: boolean
  onAccept: () => void
  onReject: () => void
}

const AppointmentCard = ({
  appointment: a,
  busy,
  onAccept,
  onReject,
}: AppointmentCardProps) => {
  const pending = a.status === "PENDING"

  return (
    <article className="min-w-0 rounded-xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">
            {formatDate(a.startsAt)}
          </p>

          <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
            {formatTime(a.startsAt)}
            <span className="px-1.5 text-subtle">–</span>
            {formatTime(a.endsAt)}
          </p>
        </div>

        <StatusBadge status={a.status} />
      </div>

      <div className="my-4 border-t border-line" />

      <div className="min-w-0">
        <p className="break-words text-base font-semibold text-foreground">
          {a.customerName}
        </p>

        <div className="mt-1.5 grid gap-1 text-sm text-subtle">
          {a.customerPhone && <p className="break-all">{a.customerPhone}</p>}
          {a.customerEmail && <p className="break-all">{a.customerEmail}</p>}
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-muted/50 p-3">
        <p className="text-xs font-medium text-subtle">Booked service</p>

        <div className="mt-1 flex min-w-0 items-start justify-between gap-3">
          <p className="min-w-0 break-words text-sm font-semibold text-foreground">
            {a.service.name}
          </p>

          <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
            {formatPrice(a.service.price, a.service.currencyCode)}
          </p>
        </div>

        <p className="mt-1 text-xs text-subtle">
          {a.service.durationMinutes} minutes
        </p>
      </div>

      <div className="mt-3 flex min-w-0 items-center justify-between gap-3">
        <span className="shrink-0 text-xs text-subtle">Reference</span>
        <span className="min-w-0 break-all text-right font-mono text-xs text-subtle">
          {a.reference}
        </span>
      </div>

      {pending && (
        <div className="mt-4 border-t border-line pt-3">
          <DecisionActions
            busy={busy}
            onAccept={onAccept}
            onReject={onReject}
          />
        </div>
      )}
    </article>
  )
}

type AppointmentTableProps = {
  appointments: AdminAppointment[]
  busyId: string | null
  onAccept: (appointment: AdminAppointment) => void
  onReject: (appointment: AdminAppointment) => void
}

const AppointmentTable = ({
  appointments,
  busyId,
  onAccept,
  onReject,
}: AppointmentTableProps) => (
  <div className="hidden min-w-0 xl:block">
    <table className="w-full table-fixed border-separate border-spacing-y-2 text-left text-sm">
      <colgroup>
        <col className="w-[21%]" />
        <col className="w-[25%]" />
        <col className="w-[20%]" />
        <col className="w-[14%]" />
        <col className="w-[20%]" />
      </colgroup>

      <thead>
        <tr className="text-xs font-medium uppercase tracking-wide text-subtle">
          <th scope="col" className="px-3 pb-1 text-left">
            Date & time
          </th>
          <th scope="col" className="px-3 pb-1 text-left">
            Customer
          </th>
          <th scope="col" className="px-3 pb-1 text-left">
            Service
          </th>
          <th scope="col" className="px-3 pb-1 text-left">
            Status
          </th>
          <th scope="col" className="px-3 pb-1 text-right">
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {appointments.map((a) => {
          const pending = a.status === "PENDING"
          const busy = busyId === a.id

          return (
            <tr key={a.id} className="align-middle">
              <td className="rounded-l-xl border-y border-l border-line bg-surface px-3 py-4">
                <p className="font-semibold text-foreground">
                  {formatDate(a.startsAt)}
                </p>
                <p className="mt-1 text-xs tabular-nums text-subtle">
                  {formatTime(a.startsAt)} – {formatTime(a.endsAt)}
                </p>
              </td>

              <td className="border-y border-line bg-surface px-3 py-4">
                <p className="break-words font-semibold text-foreground">
                  {a.customerName}
                </p>

                {a.customerPhone && (
                  <p className="mt-1 break-all text-xs text-subtle">
                    {a.customerPhone}
                  </p>
                )}

                {a.customerEmail && (
                  <p className="mt-1 break-all text-xs text-subtle">
                    {a.customerEmail}
                  </p>
                )}
              </td>

              <td className="border-y border-line bg-surface px-3 py-4">
                <p className="break-words font-medium text-foreground">
                  {a.service.name}
                </p>
                <p className="mt-1 text-xs text-subtle">
                  {a.service.durationMinutes} min
                </p>
                <p className="mt-1 text-xs font-semibold tabular-nums text-foreground">
                  {formatPrice(a.service.price, a.service.currencyCode)}
                </p>
              </td>

              <td className="border-y border-line bg-surface px-3 py-4">
                <StatusBadge status={a.status} />
                <p className="mt-2 break-all font-mono text-[10px] text-subtle">
                  {a.reference}
                </p>
              </td>

              <td className="rounded-r-xl border-y border-r border-line bg-surface px-3 py-4">
                {pending ? (
                  <div className="flex justify-end">
                    <DecisionActions
                      compact
                      busy={busy}
                      onAccept={() => onAccept(a)}
                      onReject={() => onReject(a)}
                    />
                  </div>
                ) : (
                  <p className="text-right text-xs text-subtle">No action</p>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  </div>
)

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
      setActionError(
        err instanceof ApiError ? err.message : "Could not update appointment",
      )
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid min-w-0 gap-5">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Appointments
        </h1>
        <p className="mt-1 text-sm text-subtle">
          Review requests and manage your booking schedule.
        </p>
      </header>

      <div className="min-w-0">
        <div
          role="group"
          aria-label="Filter appointments"
          className="
            flex min-w-0 items-center gap-2 overflow-x-auto
            overscroll-x-contain pb-1
            [-ms-overflow-style:none] [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:flex-wrap sm:overflow-visible sm:pb-0
          "
        >
          {FILTERS.map((filter) => {
            const active = query.filter === filter.id

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setQuery({ filter: filter.id, page: 1 })}
                className={`${
                  active ? btn.primary : `${btn.ghost} border border-line`
                } h-9 shrink-0 px-3 text-xs`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      {(error || actionError) && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-danger bg-danger-tint px-4 py-3 text-sm text-danger"
        >
          <p className="min-w-0 flex-1">{actionError ?? error}</p>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="shrink-0 font-semibold underline underline-offset-2 disabled:opacity-50"
          >
            {loading ? "Reloading…" : "Reload appointments"}
          </button>
        </div>
      )}

      {!initialized ? (
        <div className="rounded-xl border border-line bg-surface px-5 py-12 text-center text-sm text-subtle">
          Loading appointments…
        </div>
      ) : appointments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-surface px-5 py-12 text-center">
          <p className="font-medium text-foreground">
            {EMPTY_TEXT[query.filter]}
          </p>
          <p className="mt-1 text-sm text-subtle">
            Appointments matching this filter will appear here.
          </p>
        </div>
      ) : (
        <div
          aria-busy={loading}
          className={`min-w-0 transition-opacity ${
            loading ? "opacity-60" : ""
          }`}
        >
          <div className="grid gap-3 xl:hidden">
            {appointments.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                busy={busyId === a.id}
                onAccept={() => decide(a, accept)}
                onReject={() => decide(a, reject)}
              />
            ))}
          </div>

          <AppointmentTable
            appointments={appointments}
            busyId={busyId}
            onAccept={(a) => decide(a, accept)}
            onReject={(a) => decide(a, reject)}
          />
        </div>
      )}

      {initialized && totalPages > 1 && (
        <nav
          aria-label="Appointment pagination"
          className="flex flex-col gap-3 border-t border-line pt-4 text-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="text-center text-xs text-subtle sm:text-left">
            Page {page} of {totalPages}
            <span className="px-1.5">·</span>
            {total} appointments
          </span>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setQuery({ page: page - 1 })}
              className={`${btn.ghost} h-9 border border-line px-3 text-xs`}
            >
              Previous
            </button>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setQuery({ page: page + 1 })}
              className={`${btn.ghost} h-9 border border-line px-3 text-xs`}
            >
              Next
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}

const AppointmentsSection = () => (
  <AppointmentsProvider>
    <AppointmentsView />
  </AppointmentsProvider>
)

export default AppointmentsSection
