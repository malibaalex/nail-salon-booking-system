export type AppointmentStatus = "PENDING" | "ACCEPTED" | "REJECTED"

// Customer-facing (submit + lookup)
export type PublicAppointment = {
  reference: string
  status: AppointmentStatus
  service: { name: string }
  startsAt: string // ISO
  endsAt: string // ISO
}

// Staff-facing (list, upcoming, details, accept, reject)
export type AdminAppointment = {
  id: string
  reference: string
  status: AppointmentStatus
  customerName: string
  customerPhone: string
  customerEmail: string | null
  serviceId: string
  service: {
    name: string
    price: string // decimal as string
    currencyCode: string
    durationMinutes: number
  }
  startsAt: string
  endsAt: string
  decidedById: string | null
  decisionAt: string | null
  createdAt: string
}
