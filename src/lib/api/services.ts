import z from "zod"
import { ServiceSchema } from "@/app/api/v1/_validators/validator-service"
import { api, V1_BASE_PATH } from "."
import type { Paginated, Service } from "../types/service"

const PUBLIC_BASE = `${V1_BASE_PATH}/services`
const ADMIN_BASE = `${V1_BASE_PATH}/admin/services`

export type CreateServiceInput = z.input<typeof ServiceSchema.Create>
export type UpdateServiceInput = z.input<typeof ServiceSchema.Update>

// Written by hand: z.coerce makes z.input<> `unknown`
export type PublicListQuery = {
  page?: number
  pageSize?: number
}
export type AdminListQuery = PublicListQuery & {
  status?: z.infer<typeof ServiceSchema.Query>["status"] // "all" | "active" | "inactive"
}

// ---------- Public (customer-facing) ----------

export const listServices = (
  query: PublicListQuery = {},
): Promise<Paginated<Service>> =>
  api<Paginated<Service>>(PUBLIC_BASE, { query })

export const getService = (id: string): Promise<Service> =>
  api<Service>(`${PUBLIC_BASE}/${id}`)

// ---------- Admin ----------

export const adminListServices = (
  query: AdminListQuery = {},
): Promise<Paginated<Service>> => api<Paginated<Service>>(ADMIN_BASE, { query })

export const adminGetService = (id: string): Promise<Service> =>
  api<Service>(`${ADMIN_BASE}/${id}`)

export const createService = (payload: CreateServiceInput): Promise<Service> =>
  api<Service>(ADMIN_BASE, {
    method: "POST",
    body: payload,
  })

export const updateService = (
  id: string,
  payload: UpdateServiceInput,
): Promise<Service> =>
  api<Service>(`${ADMIN_BASE}/${id}`, {
    method: "PATCH",
    body: payload,
  })
