import { withBodyValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../_validators"
import { createAppointmentController } from "./appointment-create-controller"

export const POST = withErrorHandling(
  withRateLimit({ max: 5, windowMs: 10 * 60_000 })(
    withBodyValidation(Validators.AppointmentSchema.Create)(
      createAppointmentController,
    ),
  ),
)
