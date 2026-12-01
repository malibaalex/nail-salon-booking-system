import { respond } from "@/lib/core/http/respond"
import { getValidated } from "@/lib/core/http/handlers/validators"
import type { Handler } from "@/lib/core/http/handlers/wrappers"
import { serviceHelper as h } from "../../../_shared/services"
import { Validators } from "../../../_validators"

export const adminListServicesController: Handler = async (req) => {
  const { status, page, pageSize } = getValidated<
    typeof Validators.ServiceSchema.Query
  >(req, "query")

  const isActive = status === "all" ? undefined : status === "active"
  const { items, total } = await h.services.ListAll.call({
    isActive,
    page,
    pageSize,
  })
  const paginated = h.paginated(items, { page, pageSize, total })

  return respond("SUCCESS", { data: paginated })
}
