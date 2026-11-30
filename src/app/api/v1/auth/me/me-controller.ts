import { Handler } from "@/lib/core/http/handlers/wrappers"
import { auth } from "../_lib"
import { getAuthUser } from "@/lib/core/http/handlers/authenticate"
import { respond } from "@/lib/core/http/respond"

export const meController: Handler = async (req) => {
  const user = await auth.users.FindById.call(getAuthUser(req).id)
  if (!user?.isActive) return respond("UNAUTHORIZED")

  return respond("SUCCESS", { data: auth.publicUser(user) })
}
