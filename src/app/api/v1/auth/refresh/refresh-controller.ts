import { respond } from "@/lib/core/http/respond";
import type { Handler } from "@/lib/core/http/handlers/wrappers";
import { extractRefresh } from "@/lib/core/utils/server";
import { auth } from "../_lib";

export const refreshController: Handler = async (req) => {
  const token = extractRefresh(req);
  const userId =
    token &&
    (await auth.session.refresh(token, (id) => auth.users.FindById.call(id)));
  if (!userId) return respond("UNAUTHORIZED");

  return respond("SUCCESS");
};
