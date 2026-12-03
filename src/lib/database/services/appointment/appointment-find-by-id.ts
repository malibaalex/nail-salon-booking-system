import type { Appointment } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

class FindAppointmentByIdService extends BaseService<
  Appointment["id"],
  Appointment | null
> {
  protected async transaction(
    id: Appointment["id"],
  ): Promise<Appointment | null> {
    return await this.database.appointment.findUnique({ where: { id } })
  }
}

export default FindAppointmentByIdService
