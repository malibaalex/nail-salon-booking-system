import { withParamValidation } from "@/lib/core/http/handlers/validators"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { Validators } from "../../_validators"
import { getServiceController } from "./service-get-controller"

export const GET = withErrorHandling(
  withRateLimit({ max: 60, windowMs: 60_000 })(
    withParamValidation(Validators.IdParamSchema)(getServiceController),
  ),
)
