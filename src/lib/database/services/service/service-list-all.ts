import type { Service } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"
import { cursor } from "../../system/pagination"

interface ListAllServicesInput {
  isActive?: boolean
  page: number
  pageSize: number
}

interface ListAllServicesOutput {
  items: Service[]
  total: number
}

class ListAllServicesService extends BaseService<
  ListAllServicesInput,
  ListAllServicesOutput
> {
  protected async transaction({
    isActive,
    page,
    pageSize,
  }: ListAllServicesInput): Promise<ListAllServicesOutput> {
    const where = {
      ...(isActive !== undefined && { isActive }),
    }

    const [items, total] = await Promise.all([
      this.database.service.findMany({
        where,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }, { id: "asc" }],
        ...cursor(page, pageSize),
      }),
      this.database.service.count({ where }),
    ])

    return { items, total }
  }
}

export default ListAllServicesService
