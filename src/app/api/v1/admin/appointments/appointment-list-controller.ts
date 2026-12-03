import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { appointmentHelper as h } from "../../_shared/appointments"
import { Validators } from "../../_validators"

// Pending requests: GET /api/v1/admin/appointments?status=PENDING
export const adminListAppointmentsController: Handler = async (req) => {
  const { status, page, pageSize } = getValidated<
    typeof Validators.AppointmentSchema.Query
  >(req, "query")

  const { items, total } = await h.appointments.List.call({
    status: status === "all" ? undefined : status,
    page,
    pageSize,
  })

  const paginatedResult = h.paginated(items, { page, pageSize, total })

  return respond("SUCCESS", { data: paginatedResult })
}
