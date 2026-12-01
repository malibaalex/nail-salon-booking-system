import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "../../../_shared/services"
import { Validators } from "../../../_validators"

export const createServiceController: Handler = async (req) => {
  const body = getValidated<typeof Validators.ServiceSchema.Create>(req, "body")

  const service = await h.services.Create.call(body)
  return respond("CREATED", { data: h.publicService(service) })
}
