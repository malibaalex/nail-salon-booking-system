import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "../../_shared/appointments"
import { Validators } from "../../_validators"

export const lookupAppointmentController: Handler = async (req) => {
  const { reference, contact } = getValidated<
    typeof Validators.AppointmentSchema.Lookup
  >(req, "body")

  const appointment = await h.appointments.Lookup.call({ reference, contact })

  // Same answer for "unknown reference" and "wrong contact" (rule 11)
  if (!appointment) {
    return respond("NOT_FOUND", {
      message: "No appointment matches that reference and contact",
    })
  }

  return respond("SUCCESS", { data: h.publicAppointment(appointment) })
}
