import { respond } from "@/lib/core/http/respond"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { auth } from "../_lib"

export const meController: Handler = async (req) => {
  const userId = await auth.session.getUserId(req)
  if (!userId) return respond("UNAUTHORIZED")

  const user = await auth.users.FindById.call(userId)
  if (!user?.isActive) return respond("UNAUTHORIZED")

  return respond("SUCCESS", { data: auth.publicUser(user) })
}
