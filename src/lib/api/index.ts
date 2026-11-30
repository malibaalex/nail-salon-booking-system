import { env } from "../core/utils/env/client"

export const V1_BASE_PATH = "/api/v1"

export type ApiEnvelope<T = unknown> = {
  status: number
  message: string
  timestamp: string
  data: T | null
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly data: unknown = null,
  ) {
    super(message)
  }
}

type Query = Record<string, string | number | boolean | undefined>
type Options = Omit<RequestInit, "body"> & {
  body?: unknown
  query?: Query
  skipRefresh?: boolean
}

const toUrl = (path: string, query: Query = {}) => {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) params.set(key, String(value))
  }
  const qs = params.toString()
  return `${env.NEXT_PUBLIC_API_URL}${path}${qs ? `?${qs}` : ""}`
}

const send = (path: string, { body, query, skipRefresh, ...init }: Options) => {
  const headers = new Headers(init.headers)
  if (body !== undefined) headers.set("Content-Type", "application/json")
  return fetch(toUrl(path, query), {
    credentials: "include",
    ...init,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

// auth.ts registers the real refresh call here, so this file never imports auth.ts
let refresher: (() => Promise<boolean>) | null = null
let inFlight: Promise<boolean> | null = null

export const setRefresher = (fn: () => Promise<boolean>) => {
  refresher = fn
}

// Concurrent 401s share one refresh request
const refreshSession = () => {
  if (!refresher) return Promise.resolve(false)
  inFlight ??= refresher().finally(() => {
    inFlight = null
  })
  return inFlight
}

export const api = async <T = null>(
  path: string,
  options: Options = {},
): Promise<T> => {
  let res = await send(path, options)
  if (res.status === 401 && !options.skipRefresh && (await refreshSession())) {
    res = await send(path, options)
  }
  const envelope = (await res.json().catch(() => null)) as ApiEnvelope<T> | null
  if (!res.ok) {
    throw new ApiError(
      res.status,
      envelope?.message ?? `Request failed: ${res.status}`,
      envelope?.data,
    )
  }
  return envelope?.data as T
}
