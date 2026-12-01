import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "../../../../_shared/services"
import { Validators } from "@/app/api/v1/_validators"

export const adminGetServiceController: Handler = async (req) => {
  const { id } = getValidated<typeof Validators.IdParamSchema>(req, "params")

  const service = await h.services.FindById.call({ id })
  if (!service) return respond("NOT_FOUND", { message: "Service not found" })

  return respond("SUCCESS", { data: h.publicService(service) })
}
