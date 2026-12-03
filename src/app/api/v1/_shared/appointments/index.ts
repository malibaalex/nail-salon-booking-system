import type { Appointment } from "@/generated/prisma/client.js"
import Services from "@/lib/database/services"
import type { AppointmentStore } from "./stores"
import { isOverlapViolation } from "./db-error"

type DecideInput = Parameters<AppointmentStore["Decide"]["call"]>[0]
type DecideResult = Awaited<ReturnType<AppointmentStore["Decide"]["call"]>>

export class AppointmentHelper {
  constructor(readonly appointments: AppointmentStore) {}

  // Customer-safe: exactly what the lookup page displays, nothing else
  publicAppointment(a: Appointment) {
    return {
      reference: a.reference,
      status: a.status,
      service: { name: a.serviceNameSnapshot },
      startsAt: a.startsAt,
      endsAt: a.endsAt,
    }
  }

  adminAppointment(a: Appointment) {
    return {
      id: a.id,
      reference: a.reference,
      status: a.status,
      customerName: a.customerName,
      customerPhone: a.customerPhone,
      customerEmail: a.customerEmail,
      serviceId: a.serviceId,
      service: {
        name: a.serviceNameSnapshot,
        price: a.servicePriceSnapshot.toString(),
        currencyCode: a.serviceCurrencySnapshot,
        durationMinutes: a.serviceDurationSnapshot,
      },
      startsAt: a.startsAt,
      endsAt: a.endsAt,
      decidedById: a.decidedById,
      decisionAt: a.decisionAt,
      createdAt: a.createdAt,
    }
  }

  async decide(input: DecideInput): Promise<DecideResult> {
    try {
      return await this.appointments.Decide.call(input)
    } catch (error) {
      if (isOverlapViolation(error)) return { ok: false, reason: "CONFLICT" }
      throw error
    }
  }

  paginated(
    items: Appointment[],
    {
      page,
      pageSize,
      total,
    }: { page: number; pageSize: number; total: number },
  ) {
    return {
      items: items.map((a) => this.adminAppointment(a)),
      meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    }
  }
}

export const appointmentHelper = new AppointmentHelper(Services.Appointment)
