import { withBodyValidation } from "@/lib/core/http/handlers/validators";
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers";
import { Validators } from "../../_validators";
import { loginController } from "./login-controller";

export const POST = withErrorHandling(
  withRateLimit({ max: 10, windowMs: 60_000 })(
    withBodyValidation(Validators.AuthSchema.SignIn)(loginController),
  ),
);
