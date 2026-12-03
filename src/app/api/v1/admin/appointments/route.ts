import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import { withQueryValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../_validators"
import { adminListAppointmentsController } from "./appointment-list-controller"

export const GET = withErrorHandling(
  withRateLimit()(
    withAuthenticate(
      withQueryValidation(Validators.AppointmentSchema.Query)(
        adminListAppointmentsController,
      ),
    ),
  ),
)
