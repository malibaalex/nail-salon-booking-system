import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "../_shared/appointments"
import { Validators } from "../_validators"

export const createAppointmentController: Handler = async (req) => {
  const body = getValidated<typeof Validators.AppointmentSchema.Create>(
    req,
    "body",
  )

  const appointment = await h.appointments.Create.call(body)
  if (!appointment) {
    return respond("BAD_REQUEST", { message: "Service is not available" })
  }

  // Rule 9: PENDING, never presented as confirmed
  return respond("CREATED", {
    message:
      "Your appointment request has been received. It is awaiting salon confirmation. The salon will contact you once your request has been reviewed.",
    data: h.publicAppointment(appointment),
  })
}
