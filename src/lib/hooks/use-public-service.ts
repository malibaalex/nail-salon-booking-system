"use client"

import { useEffect, useState } from "react"
import { ApiError } from "@/lib/api"
import { listServices, type PublicListQuery } from "@/lib/api/services"
import type { Paginated, Service } from "@/lib/types/service"

type State = { data: Paginated<Service> | null; error: string | null }

export const usePublicServices = ({ page, pageSize }: PublicListQuery = {}) => {
  const [state, setState] = useState<State>({ data: null, error: null })

  useEffect(() => {
    let active = true
    listServices({ page, pageSize })
      .then((data) => active && setState({ data, error: null }))
      .catch(
        (err) =>
          active &&
          setState({
            data: null,
            error:
              err instanceof ApiError ? err.message : "Failed to load services",
          }),
      )
    return () => {
      active = false
    }
  }, [page, pageSize])

  return {
    services: state.data?.items ?? [],
    meta: state.data?.meta ?? null,
    loading: state.data === null && state.error === null,
    error: state.error,
  }
}
