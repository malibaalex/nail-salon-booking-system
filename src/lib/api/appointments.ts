import z from "zod"
import { api, V1_BASE_PATH } from "."
import { AppointmentSchema } from "@/app/api/v1/_validators/validation-appointment"
import type { AdminAppointment, PublicAppointment } from "../types/appointment"
import type { Paginated } from "../types/service"

const PUBLIC_BASE = `${V1_BASE_PATH}/appointments`
const ADMIN_BASE = `${V1_BASE_PATH}/admin/appointments`

// z.input: startsAt is an ISO string on the wire (the Date is made server-side)
export type CreateAppointmentInput = z.input<typeof AppointmentSchema.Create>
export type LookupAppointmentInput = z.input<typeof AppointmentSchema.Lookup>

// Written by hand: z.coerce makes z.input<> `unknown`
export type UpcomingQuery = {
  page?: number
  pageSize?: number
}
export type AdminAppointmentQuery = UpcomingQuery & {
  status?: z.infer<typeof AppointmentSchema.Query>["status"] // "all" | AppointmentStatus
}

// ---------- Public (customer-facing) ----------

export const submitAppointment = (
  payload: CreateAppointmentInput,
): Promise<PublicAppointment> =>
  api<PublicAppointment>(PUBLIC_BASE, { method: "POST", body: payload })

export const lookupAppointment = (
  payload: LookupAppointmentInput,
): Promise<PublicAppointment> =>
  api<PublicAppointment>(`${PUBLIC_BASE}/lookup`, {
    method: "POST",
    body: payload,
  })

// ---------- Admin ----------

export const adminListAppointments = (
  query: AdminAppointmentQuery = {},
): Promise<Paginated<AdminAppointment>> =>
  api<Paginated<AdminAppointment>>(ADMIN_BASE, { query })

export const adminUpcomingAppointments = (
  query: UpcomingQuery = {},
): Promise<Paginated<AdminAppointment>> =>
  api<Paginated<AdminAppointment>>(`${ADMIN_BASE}/upcoming`, { query })

export const adminGetAppointment = (id: string): Promise<AdminAppointment> =>
  api<AdminAppointment>(`${ADMIN_BASE}/${id}`)

export const acceptAppointment = (id: string): Promise<AdminAppointment> =>
  api<AdminAppointment>(`${ADMIN_BASE}/${id}/accept`, { method: "POST" })

export const rejectAppointment = (id: string): Promise<AdminAppointment> =>
  api<AdminAppointment>(`${ADMIN_BASE}/${id}/reject`, { method: "POST" })
