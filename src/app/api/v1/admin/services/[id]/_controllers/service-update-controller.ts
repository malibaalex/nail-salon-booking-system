import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "@/app/api/v1/_shared/services"
import { Validators } from "@/app/api/v1/_validators"

export const updateServiceController: Handler = async (req) => {
  const { id } = getValidated<typeof Validators.IdParamSchema>(req, "params")
  const data = getValidated<typeof Validators.ServiceSchema.Update>(req, "body")

  const existing = await h.services.FindById.call({ id })
  if (!existing) return respond("NOT_FOUND", { message: "Service not found" })

  const service = await h.services.Update.call({ id, data })
  return respond("SUCCESS", { data: h.publicService(service) })
}
