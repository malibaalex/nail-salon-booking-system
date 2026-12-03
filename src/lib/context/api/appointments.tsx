"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import {
  acceptAppointment,
  adminListAppointments,
  adminUpcomingAppointments,
  rejectAppointment,
  type AdminAppointmentQuery,
} from "@/lib/api/appointments"
import { ApiError } from "@/lib/api"
import { useAuth } from "./auth"
import type { AdminAppointment } from "@/lib/types/appointment"
import type { Paginated } from "@/lib/types/service"

// "upcoming" maps to its own endpoint; the rest are the list's status filter
export type AppointmentFilter =
  NonNullable<AdminAppointmentQuery["status"]> | "upcoming"

export type AppointmentsQuery = {
  filter: AppointmentFilter
  page: number
  pageSize: number
}

type AppointmentsContextType = {
  appointments: AdminAppointment[]
  page: number
  pageSize: number
  total: number
  totalPages: number
  query: AppointmentsQuery
  loading: boolean
  initialized: boolean
  error: string | null
  setQuery: (patch: Partial<AppointmentsQuery>) => void
  refresh: () => void
  accept: (id: string) => Promise<AdminAppointment>
  reject: (id: string) => Promise<AdminAppointment>
}

// The outcome of one fetch, tagged with what it was fetched for
type Settled<A> = {
  admin: A
  query: AppointmentsQuery
  version: number
  data: Paginated<AdminAppointment> | null
  error: string | null
}

const AppointmentsContext = createContext<AppointmentsContextType | null>(null)

// Pending is the staff's work queue, so it's the default view
const DEFAULT_QUERY: AppointmentsQuery = {
  filter: "PENDING",
  page: 1,
  pageSize: 20,
}

const fetchPage = ({ filter, page, pageSize }: AppointmentsQuery) =>
  filter === "upcoming"
    ? adminUpcomingAppointments({ page, pageSize })
    : adminListAppointments({ status: filter, page, pageSize })

export const AppointmentsProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { admin } = useAuth()

  const [query, setQueryState] = useState<AppointmentsQuery>(DEFAULT_QUERY)
  // Bumped to force a refetch with the same query (after accept/reject)
  const [version, setVersion] = useState(0)
  const [settled, setSettled] = useState<Settled<typeof admin> | null>(null)

  // Fetch only while signed in. State is set in the promise callbacks,
  // never synchronously in the effect body. `active` drops stale responses
  // (query change, logout, unmount).
  useEffect(() => {
    if (!admin) return
    let active = true

    fetchPage(query)
      .then((data) => {
        if (active) setSettled({ admin, query, version, data, error: null })
      })
      .catch((err) => {
        if (!active) return
        const message =
          err instanceof ApiError ? err.message : "Failed to load appointments"
        // Keep the last good data on screen if a refetch fails
        setSettled((prev) => ({
          admin,
          query,
          version,
          data: prev?.admin === admin ? prev.data : null,
          error: message,
        }))
      })

    return () => {
      active = false
    }
  }, [admin, query, version])

  const setQuery = useCallback((patch: Partial<AppointmentsQuery>) => {
    setQueryState((prev) => ({
      ...prev,
      ...patch,
      // Changing the filter or page size invalidates the current page
      page:
        patch.page ??
        (patch.filter !== undefined || patch.pageSize !== undefined
          ? 1
          : prev.page),
    }))
  }, [])

  const refresh = useCallback(() => setVersion((v) => v + 1), [])

  const handleAccept = useCallback(
    async (id: string) => {
      // 404/409 throw to the caller (409 = already decided or time overlap)
      const appointment = await acceptAppointment(id)
      // Refetch: the row leaves the Pending view once decided
      refresh()
      return appointment
    },
    [refresh],
  )

  const handleReject = useCallback(
    async (id: string) => {
      const appointment = await rejectAppointment(id)
      refresh()
      return appointment
    },
    [refresh],
  )

  // Everything below is derived at render time
  const signedIn = admin !== null
  // Ignore results that belong to a previous admin session
  const current = settled?.admin === admin ? settled : null
  const isFresh =
    current !== null && current.query === query && current.version === version

  const value = useMemo(
    () => ({
      appointments: current?.data?.items ?? [],
      page: current?.data?.meta.page ?? query.page,
      pageSize: current?.data?.meta.pageSize ?? query.pageSize,
      total: current?.data?.meta.total ?? 0,
      totalPages: current?.data?.meta.totalPages ?? 0,
      query,
      loading: signedIn && !isFresh,
      initialized: signedIn && current !== null,
      error: current?.error ?? null,
      setQuery,
      refresh,
      accept: handleAccept,
      reject: handleReject,
    }),
    [
      current,
      signedIn,
      isFresh,
      query,
      setQuery,
      refresh,
      handleAccept,
      handleReject,
    ],
  )

  return (
    <AppointmentsContext.Provider value={value}>
      {children}
    </AppointmentsContext.Provider>
  )
}

export const useAppointments = (): AppointmentsContextType => {
  const ctx = useContext(AppointmentsContext)
  if (!ctx) {
    throw new Error("useAppointments must be used inside AppointmentsProvider")
  }
  return ctx
}
