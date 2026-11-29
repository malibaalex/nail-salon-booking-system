import { withAuthenticate } from "@/lib/core/http/handlers/authenticate";
import { withBodyValidation } from "@/lib/core/http/handlers/validators";
import {
  withErrorHandling,
  withRateLimit,
} from "@/lib/core/http/handlers/wrappers";
import { Validators } from "../../_validators";
import { changePasswordController } from "./change-password-controller";

export const POST = withErrorHandling(
  withRateLimit({ max: 5, windowMs: 60_000 })(
    withAuthenticate(
      withBodyValidation(Validators.UserSchema.ChangePassword)(
        changePasswordController,
      ),
    ),
  ),
);
