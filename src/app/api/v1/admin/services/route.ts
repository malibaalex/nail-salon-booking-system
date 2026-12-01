// api/admin/services/route.ts
import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import {
  withBodyValidation,
  withQueryValidation,
} from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../_validators"
import { adminListServicesController } from "./_controllers/service-list-controller"
import { createServiceController } from "./_controllers/service-create-controller"

export const GET = withErrorHandling(
  withRateLimit()(
    withAuthenticate(
      withQueryValidation(Validators.ServiceSchema.Query)(
        adminListServicesController,
      ),
    ),
  ),
)

export const POST = withErrorHandling(
  withRateLimit({ max: 30, windowMs: 60_000 })(
    withAuthenticate(
      withBodyValidation(Validators.ServiceSchema.Create)(
        createServiceController,
      ),
    ),
  ),
)
