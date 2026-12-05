"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/context/api"
import { ApiError } from "@/lib/api"
import {
  adminListAppointments,
  adminUpcomingAppointments,
} from "@/lib/api/appointments"
import type { AdminAppointment } from "@/lib/types/appointment"

type OverviewData = {
  pendingTotal: number
  pending: AdminAppointment[]
  upcoming: AdminAppointment[]
}

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
  month: "short",
})

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
})

const OverviewSection = () => {
  const { admin } = useAuth()
  const [data, setData] = useState<OverviewData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    if (!admin) return

    let active = true

    const load = async () => {
      setLoading(true)
      setError(null)

      try {
        const [pendingResult, upcomingResult] = await Promise.all([
          adminListAppointments({
            status: "PENDING",
            page: 1,
            pageSize: 5,
          }),
          adminUpcomingAppointments({
            page: 1,
            pageSize: 5,
          }),
        ])

        if (!active) return

        setData({
          pendingTotal: pendingResult.meta.total,
          pending: pendingResult.items,
          upcoming: upcomingResult.items,
        })
      } catch (err) {
        if (!active) return
        setError(
          err instanceof ApiError ? err.message : "Unable to load overview.",
        )
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [admin, refreshKey])

  return (
    <section className="min-w-0 space-y-5">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-subtle">Appointment activity</p>
      </header>

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5"
        >
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          <button
            type="button"
            onClick={() => setRefreshKey((v) => v + 1)}
            className="shrink-0 text-sm font-medium underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-surface p-3 sm:p-4">
          <p className="text-xs font-medium text-subtle sm:text-sm">
            Pending requests
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {loading ? "—" : (data?.pendingTotal ?? "—")}
          </p>
        </div>

        <div className="rounded-xl border border-line bg-surface p-3 sm:p-4">
          <p className="text-xs font-medium text-subtle sm:text-sm">Upcoming</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {loading ? "—" : (data?.upcoming.length ?? "—")}
          </p>
          <p className="mt-1 text-[11px] text-subtle">In the next 5 results</p>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-3 py-3 sm:px-4">
          <h2 className="text-sm font-semibold">Pending requests</h2>
          {data && (
            <span className="text-xs tabular-nums text-subtle">
              {data.pendingTotal} total
            </span>
          )}
        </div>

        {loading ? (
          <p className="px-3 py-5 text-sm text-subtle">Loading…</p>
        ) : !data?.pending.length ? (
          <p className="px-3 py-5 text-sm text-subtle">No pending requests.</p>
        ) : (
          <div className="divide-y divide-line">
            {data.pending.map((appointment) => (
              <article
                key={appointment.id}
                className="flex min-w-0 items-center justify-between gap-3 px-3 py-3 sm:px-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {appointment.customerName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-subtle">
                    {appointment.service.name}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs font-medium">
                    {dateFormatter.format(new Date(appointment.startsAt))}
                  </p>
                  <p className="mt-0.5 text-xs text-subtle">
                    {timeFormatter.format(new Date(appointment.startsAt))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-3 py-3 sm:px-4">
          <h2 className="text-sm font-semibold">Upcoming appointments</h2>
        </div>

        {loading ? (
          <p className="px-3 py-5 text-sm text-subtle">Loading…</p>
        ) : !data?.upcoming.length ? (
          <p className="px-3 py-5 text-sm text-subtle">
            No upcoming appointments.
          </p>
        ) : (
          <div className="divide-y divide-line">
            {data.upcoming.map((appointment) => (
              <article
                key={appointment.id}
                className="flex min-w-0 items-center justify-between gap-3 px-3 py-3 sm:px-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {appointment.customerName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-subtle">
                    {appointment.service.name}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs font-medium">
                    {dateFormatter.format(new Date(appointment.startsAt))}
                  </p>
                  <p className="mt-0.5 text-xs text-subtle">
                    {timeFormatter.format(new Date(appointment.startsAt))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  )
}

export default OverviewSection
