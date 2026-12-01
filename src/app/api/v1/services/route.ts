import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { listServicesController } from "./service-list-controller"

export const GET = withErrorHandling(
  withRateLimit({ max: 60, windowMs: 60_000 })(listServicesController),
)
