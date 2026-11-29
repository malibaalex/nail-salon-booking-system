import { respond } from "@/lib/core/http/respond";
import { getValidated } from "@/lib/core/http/handlers/validators";
import type { Handler } from "@/lib/core/http/handlers/wrappers";
import { verifyPassword } from "@/lib/core/utils/server";
import { auth } from "../_lib";
import { Validators } from "../../_validators";

export const loginController: Handler = async (req) => {
  const { email, password } = getValidated<typeof Validators.AuthSchema.SignIn>(
    req,
    "body",
  );

  const user = await auth.users.FindByEmail.call(email);
  const valid =
    user?.isActive && (await verifyPassword(password, user.passwordHash));
  if (!user || !valid) {
    return respond("UNAUTHORIZED", { message: "Invalid email or password" });
  }

  await auth.session.issueSession(user.id, user.email);
  return respond("SUCCESS", { data: auth.publicUser(user) });
};
