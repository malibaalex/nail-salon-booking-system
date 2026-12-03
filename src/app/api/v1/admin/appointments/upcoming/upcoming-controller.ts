import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "../../../_shared/appointments"
import { Validators } from "../../../_validators"

// Accepted appointments that have not started yet, for manual follow-up calls
export const adminUpcomingAppointmentsController: Handler = async (req) => {
  const { page, pageSize } = getValidated<
    typeof Validators.AppointmentSchema.UpcomingQuery
  >(req, "query")

  const { items, total } = await h.appointments.List.call({
    status: "ACCEPTED",
    upcoming: true,
    page,
    pageSize,
  })

  const paginatedResult = h.paginated(items, { page, pageSize, total })

  return respond("SUCCESS", { data: paginatedResult })
}
