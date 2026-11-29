import z from "zod";
import { IdSchema, IdParamSchema } from "./validator-id";
import { AuthSchema } from "./validator-auth";
import { UserSchema } from "./validator-user";
import { RefreshTokenSchema } from "./validator-refresh";

export const Validators = {
  IdSchema,
  IdParamSchema,
  UserSchema,
  RefreshTokenSchema,
  AuthSchema,
};
