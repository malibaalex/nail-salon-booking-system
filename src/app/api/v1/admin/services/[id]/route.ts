import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import {
  withBodyValidation,
  withParamValidation,
} from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../../_validators"
import { adminGetServiceController } from "./_controllers/service-get-controller"
import { updateServiceController } from "./_controllers/service-update-controller"

export const GET = withErrorHandling(
  withRateLimit()(
    withAuthenticate(
      withParamValidation(Validators.IdParamSchema)(adminGetServiceController),
    ),
  ),
)

export const PATCH = withErrorHandling(
  withRateLimit({ max: 30, windowMs: 60_000 })(
    withAuthenticate(
      withParamValidation(Validators.IdParamSchema)(
        withBodyValidation(Validators.ServiceSchema.Update)(
          updateServiceController,
        ),
      ),
    ),
  ),
)
