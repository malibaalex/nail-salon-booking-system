import type { Service } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

type FindServiceByIdInput = {
  id: Service["id"]
  onlyActive?: boolean
}

class FindServiceByIdService extends BaseService<
  FindServiceByIdInput,
  Service | null
> {
  protected async transaction({
    id,
    onlyActive = false,
  }: FindServiceByIdInput): Promise<Service | null> {
    return await this.database.service.findFirst({
      where: { id, ...(onlyActive && { isActive: true }) },
    })
  }
}

export default FindServiceByIdService
