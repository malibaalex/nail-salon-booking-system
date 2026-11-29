import { respond } from "@/lib/core/http/respond";
import type { Handler } from "@/lib/core/http/handlers/wrappers";
import { extractRefresh } from "@/lib/core/utils/server";
import { auth } from "../_lib";

export const logoutController: Handler = async (req) => {
  await auth.session.endSession(extractRefresh(req));
  return respond("SUCCESS");
};
