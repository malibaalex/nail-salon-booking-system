import type { Prisma, Service } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

type CreateServiceInput = Prisma.ServiceCreateInput

class CreateServiceService extends BaseService<CreateServiceInput, Service> {
  protected async transaction(data: CreateServiceInput): Promise<Service> {
    return await this.database.service.create({ data })
  }
}

export default CreateServiceService
