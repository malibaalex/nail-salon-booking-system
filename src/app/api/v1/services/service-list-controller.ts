import { respond } from "@/lib/core/http/respond"
import {
  getValidated,
  withQueryValidation,
} from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "../_shared/services"
import { Validators } from "../_validators"

export const listServicesController: Handler = withQueryValidation(
  Validators.ServiceSchema.PublicQuery,
)(async (req) => {
  const { page, pageSize } = getValidated<
    typeof Validators.ServiceSchema.PublicQuery
  >(req, "query")

  const { items, total } = await h.services.ListActiveOnly.call({
    page,
    pageSize,
  })
  const paginatedResult = h.paginated(items, { page, pageSize, total })

  return respond("SUCCESS", { data: paginatedResult })
})
