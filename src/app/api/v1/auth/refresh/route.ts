import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers"
import { refreshController } from "./refresh-controller"

export const POST = withErrorHandling(
  withRateLimit({ max: 30, windowMs: 60_000 })(refreshController),
)
