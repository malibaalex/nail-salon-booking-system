import Services from "@/lib/database/services"
import type { ServiceStore } from "./stores"

type ServiceRecord = NonNullable<
  Awaited<ReturnType<ServiceStore["FindById"]["call"]>>
>

export class ServiceHelper {
  constructor(readonly services: ServiceStore) {}

  // Decimal -> string so the price keeps its precision in JSON
  publicService(s: ServiceRecord) {
    return {
      id: s.id,
      name: s.name,
      description: s.description,
      imageUrl: s.imageUrl,
      sortOrder: s.sortOrder,
      price: s.price.toString(),
      currencyCode: s.currencyCode,
      durationMinutes: s.durationMinutes,
      isActive: s.isActive,
    }
  }

  paginated(
    items: ServiceRecord[],
    {
      page,
      pageSize,
      total,
    }: { page: number; pageSize: number; total: number },
  ) {
    return {
      items: items.map((s) => this.publicService(s)),
      meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    }
  }
}

export const serviceHelper = new ServiceHelper(Services.Service)
