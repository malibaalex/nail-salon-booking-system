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
  adminListServices,
  createService,
  updateService,
  type AdminListQuery,
  type CreateServiceInput,
  type UpdateServiceInput,
} from "@/lib/api/services"
import { ApiError } from "@/lib/api"
import { useAuth } from "./auth"
import type { Paginated, Service } from "@/lib/types/service"

type ServicesContextType = {
  services: Service[]
  page: number
  pageSize: number
  total: number
  totalPages: number
  query: AdminListQuery
  loading: boolean
  initialized: boolean
  error: string | null
  setQuery: (patch: AdminListQuery) => void
  refresh: () => void
  create: (payload: CreateServiceInput) => Promise<Service>
  update: (id: string, payload: UpdateServiceInput) => Promise<Service>
}

// The outcome of one fetch, tagged with what it was fetched for
type Settled<A> = {
  admin: A
  query: AdminListQuery
  version: number
  data: Paginated<Service> | null
  error: string | null
}

const ServicesContext = createContext<ServicesContextType | null>(null)

const DEFAULT_QUERY: AdminListQuery = { page: 1, pageSize: 20, status: "all" }

export const ServicesProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { admin } = useAuth()

  const [query, setQueryState] = useState<AdminListQuery>(DEFAULT_QUERY)
  // Bumped to force a refetch with the same query (after create/update)
  const [version, setVersion] = useState(0)
  const [settled, setSettled] = useState<Settled<typeof admin> | null>(null)

  // Fetch only while signed in. State is set in the promise callbacks,
  // never synchronously in the effect body. `active` drops stale responses
  // (query change, logout, unmount).
  useEffect(() => {
    if (!admin) return
    let active = true

    adminListServices(query)
      .then((data) => {
        if (active) setSettled({ admin, query, version, data, error: null })
      })
      .catch((err) => {
        if (!active) return
        const message =
          err instanceof ApiError ? err.message : "Failed to load services"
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

  const setQuery = useCallback((patch: AdminListQuery) => {
    setQueryState((prev) => ({
      ...prev,
      ...patch,
      // Changing the filter or page size invalidates the current page
      page:
        patch.page ??
        (patch.status !== undefined || patch.pageSize !== undefined
          ? 1
          : prev.page),
    }))
  }, [])

  const refresh = useCallback(() => setVersion((v) => v + 1), [])

  const handleCreate = useCallback(
    async (payload: CreateServiceInput) => {
      const service = await createService(payload)
      // Refetch: the new row's position depends on sortOrder, filter and page
      refresh()
      return service
    },
    [refresh],
  )

  const handleUpdate = useCallback(
    async (id: string, payload: UpdateServiceInput) => {
      const service = await updateService(id, payload)
      // Refetch: toggling isActive can move the row out of the current filter
      refresh()
      return service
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
      services: current?.data?.items ?? [],
      page: current?.data?.meta.page ?? query.page ?? 1,
      pageSize: current?.data?.meta.pageSize ?? query.pageSize ?? 20,
      total: current?.data?.meta.total ?? 0,
      totalPages: current?.data?.meta.totalPages ?? 0,
      query,
      loading: signedIn && !isFresh,
      initialized: signedIn && current !== null,
      error: current?.error ?? null,
      setQuery,
      refresh,
      create: handleCreate,
      update: handleUpdate,
    }),
    [
      current,
      signedIn,
      isFresh,
      query,
      setQuery,
      refresh,
      handleCreate,
      handleUpdate,
    ],
  )

  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  )
}

export const useServices = (): ServicesContextType => {
  const ctx = useContext(ServicesContext)
  if (!ctx) {
    throw new Error("useServices must be used inside ServicesProvider")
  }
  return ctx
}
