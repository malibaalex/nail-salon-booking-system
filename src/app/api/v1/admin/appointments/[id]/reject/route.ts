import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import { withParamValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../../../_validators"
import { rejectAppointmentController } from "../_controllers/appointment-decide-controller"

export const POST = withErrorHandling(
  withRateLimit({ max: 30, windowMs: 60_000 })(
    withAuthenticate(
      withParamValidation(Validators.IdParamSchema)(
        rejectAppointmentController,
      ),
    ),
  ),
)
