import { IdSchema, IdParamSchema } from "./validator-id"
import { AuthSchema } from "./validator-auth"
import { UserSchema } from "./validator-user"
import { RefreshTokenSchema } from "./validator-refresh"
import { ServiceSchema } from "./validator-service"

export const Validators = {
  IdSchema,
  IdParamSchema,
  UserSchema,
  RefreshTokenSchema,
  AuthSchema,
  ServiceSchema,
}
