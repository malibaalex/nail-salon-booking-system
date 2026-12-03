import { withBodyValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../_validators"
import { lookupAppointmentController } from "./lookup-controller"

export const POST = withErrorHandling(
  withRateLimit({ max: 10, windowMs: 10 * 60_000 })(
    withBodyValidation(Validators.AppointmentSchema.Lookup)(
      lookupAppointmentController,
    ),
  ),
)
