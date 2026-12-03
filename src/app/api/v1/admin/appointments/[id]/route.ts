import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import { withParamValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../../_validators"
import { adminGetAppointmentController } from "./_controllers/appointment-get-controller"

export const GET = withErrorHandling(
  withRateLimit()(
    withAuthenticate(
      withParamValidation(Validators.IdParamSchema)(
        adminGetAppointmentController,
      ),
    ),
  ),
)
