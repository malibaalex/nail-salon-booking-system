// appointment/appointment-list.ts
import type {
  Appointment,
  AppointmentStatus,
  Prisma,
} from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"
import { cursor } from "../../system/pagination"

interface ListAppointmentsInput {
  status?: AppointmentStatus
  upcoming?: boolean // only appointments that have not started yet
  page: number
  pageSize: number
}

interface ListAppointmentsOutput {
  items: Appointment[]
  total: number
}

class ListAppointmentsService extends BaseService<
  ListAppointmentsInput,
  ListAppointmentsOutput
> {
  protected async transaction({
    status,
    upcoming,
    page,
    pageSize,
  }: ListAppointmentsInput): Promise<ListAppointmentsOutput> {
    const where: Prisma.AppointmentWhereInput = {
      ...(status && { status }),
      ...(upcoming && { startsAt: { gte: new Date() } }),
    }

    // Pending: oldest request first. Everything else: soonest appointment first.
    const orderBy: Prisma.AppointmentOrderByWithRelationInput[] =
      status === "PENDING"
        ? [{ createdAt: "asc" }, { id: "asc" }]
        : [{ startsAt: "asc" }, { id: "asc" }]

    const [items, total] = await Promise.all([
      this.database.appointment.findMany({
        where,
        orderBy,
        ...cursor(page, pageSize),
      }),
      this.database.appointment.count({ where }),
    ])
    return { items, total }
  }
}

export default ListAppointmentsService
