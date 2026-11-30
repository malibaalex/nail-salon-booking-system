import { withAuthenticate } from "@/lib/core/http/handlers/authenticate"
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { meController } from "./me-controller"

export const GET = withErrorHandling(
  withRateLimit({ max: 60, windowMs: 60_000 })(withAuthenticate(meController)),
)
