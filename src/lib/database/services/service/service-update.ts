import type { Prisma, Service } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

type UpdateServiceInput = {
  id: Service["id"]
  data: Prisma.ServiceUpdateInput
}

class UpdateServiceService extends BaseService<UpdateServiceInput, Service> {
  protected async transaction({
    id,
    data,
  }: UpdateServiceInput): Promise<Service> {
    return await this.database.service.update({
      where: { id },
      data,
    })
  }
}

export default UpdateServiceService
