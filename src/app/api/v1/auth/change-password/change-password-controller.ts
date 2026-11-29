import { getAuthUser } from "@/lib/core/http/handlers/authenticate";
import { respond } from "@/lib/core/http/respond";
import { getValidated } from "@/lib/core/http/handlers/validators";
import type { Handler } from "@/lib/core/http/handlers/wrappers";
import { hashPassword, verifyPassword } from "@/lib/core/utils/server";
import { auth } from "../_lib";
import { Validators } from "../../_validators";

export const changePasswordController: Handler = async (req) => {
  const { currentPassword, newPassword } = getValidated<
    typeof Validators.UserSchema.ChangePassword
  >(req, "body");

  const user = await auth.users.FindById.call(getAuthUser(req).id);
  if (!user?.isActive) return respond("UNAUTHORIZED");

  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    return respond("BAD_REQUEST", { message: "Current password is incorrect" });
  }

  await auth.users.Update.call({
    id: user.id,
    data: { passwordHash: await hashPassword(newPassword) },
  });
  await auth.session.issueSession(user.id, user.email);
  return respond("SUCCESS");
};
