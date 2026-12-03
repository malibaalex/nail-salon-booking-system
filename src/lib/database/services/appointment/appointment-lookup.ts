import type { Appointment } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

interface LookupAppointmentInput {
  reference: string
  // Normalized phone (E.164) or lowercased email, as used at booking
  contact: string
}

// null for BOTH "no such reference" and "contact does not match",
// so a caller cannot tell which references exist (rule 11)
class LookupAppointmentService extends BaseService<
  LookupAppointmentInput,
  Appointment | null
> {
  protected async transaction({
    reference,
    contact,
  }: LookupAppointmentInput): Promise<Appointment | null> {
    return await this.database.appointment.findFirst({
      where: {
        reference,
        OR: [{ customerPhone: contact }, { customerEmail: contact }],
      },
    })
  }
}

export default LookupAppointmentService
