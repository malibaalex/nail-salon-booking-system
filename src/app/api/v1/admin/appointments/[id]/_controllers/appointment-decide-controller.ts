import { respond } from "@/lib/core/http/respond"
import { getAuthUser } from "@/lib/core/http/handlers/authenticate"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "@/app/api/v1/_shared/appointments"
import { Validators } from "@/app/api/v1/_validators"

const decide =
  (decision: "ACCEPTED" | "REJECTED"): Handler =>
  async (req) => {
    const { id } = getValidated<typeof Validators.IdParamSchema>(req, "params")

    const result = await h.decide({
      id,
      decision,
      decidedById: getAuthUser(req).id as string,
    })
    if (!result.ok) {
      if (result.reason === "NOT_FOUND") {
        return respond("NOT_FOUND", { message: "Appointment not found" })
      }
      return respond("CONFLICT", {
        message:
          result.reason === "NOT_PENDING"
            ? "This request has already been decided"
            : "This time overlaps with an accepted appointment",
      })
    }

    return respond("SUCCESS", { data: h.adminAppointment(result.appointment) })
  }

export const acceptAppointmentController = decide("ACCEPTED")
export const rejectAppointmentController = decide("REJECTED")
