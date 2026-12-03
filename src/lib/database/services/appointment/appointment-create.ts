import type { Appointment } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"
import { generateAppointmentReference } from "./appointment-reference"

interface CreateAppointmentInput {
  serviceId: string
  customerName: string
  customerPhone: string
  customerEmail?: string
  startsAt: Date
}

// null = service does not exist or is inactive
class CreateAppointmentService extends BaseService<
  CreateAppointmentInput,
  Appointment | null
> {
  protected async transaction({
    serviceId,
    startsAt,
    ...customer
  }: CreateAppointmentInput): Promise<Appointment | null> {
    const service = await this.database.service.findFirst({
      where: { id: serviceId, isActive: true },
    })
    if (!service) return null

    return await this.database.appointment.create({
      data: {
        ...customer,
        reference: await this.uniqueReference(),
        serviceId: service.id,
        serviceNameSnapshot: service.name,
        servicePriceSnapshot: service.price,
        serviceCurrencySnapshot: service.currencyCode,
        serviceDurationSnapshot: service.durationMinutes,
        startsAt,
        endsAt: new Date(startsAt.getTime() + service.durationMinutes * 60_000),
      },
    })
  }

  // Check-then-insert instead of catch-and-retry: inside a Postgres transaction
  // a unique violation aborts the whole transaction, so a retry could not run.
  // The @unique index stays as the final backstop.
  private async uniqueReference(): Promise<string> {
    for (let attempt = 0; attempt < 5; attempt++) {
      const reference = generateAppointmentReference()
      const taken = await this.database.appointment.findUnique({
        where: { reference },
        select: { id: true },
      })
      if (!taken) return reference
    }
    throw new Error("Could not generate a unique appointment reference")
  }
}

export default CreateAppointmentService
