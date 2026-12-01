import type { Service } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"
import { cursor } from "../../system/pagination"

interface ListActiveOnlyInput {
  page: number
  pageSize: number
}

interface ListActiveOnlyOutput {
  items: Service[]
  total: number
}

class ListActiveOnlyServicesService extends BaseService<
  ListActiveOnlyInput,
  ListActiveOnlyOutput
> {
  protected async transaction({
    page,
    pageSize,
  }: ListActiveOnlyInput): Promise<ListActiveOnlyOutput> {
    const where = { isActive: true }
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

export default ListActiveOnlyServicesService
