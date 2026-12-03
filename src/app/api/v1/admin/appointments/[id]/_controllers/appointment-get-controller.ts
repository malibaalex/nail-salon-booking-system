import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "../../../../_shared/appointments"
import { Validators } from "../../../../_validators"

export const adminGetAppointmentController: Handler = async (req) => {
  const { id } = getValidated<typeof Validators.IdParamSchema>(req, "params")

  const appointment = await h.appointments.FindById.call(id)
  if (!appointment) {
    return respond("NOT_FOUND", { message: "Appointment not found" })
  }

  return respond("SUCCESS", { data: h.adminAppointment(appointment) })
}
