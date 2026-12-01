import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "../../_shared/services"
import { Validators } from "../../_validators"

export const getServiceController: Handler = async (req) => {
  const { id } = getValidated<typeof Validators.IdParamSchema>(req, "params")

  // onlyActive: inactive services look like "not found" to customers
  const service = await h.services.FindById.call({ id, onlyActive: true })
  if (!service) return respond("NOT_FOUND", { message: "Service not found" })

  return respond("SUCCESS", { data: h.publicService(service) })
}
