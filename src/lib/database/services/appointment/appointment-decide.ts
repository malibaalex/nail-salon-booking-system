import type { Appointment } from "@/generated/prisma/client.js"
import { BaseService } from "../../system/base-service"

interface DecideAppointmentInput {
  id: Appointment["id"]
  decision: "ACCEPTED" | "REJECTED"
  decidedById: string
}

type DecideAppointmentOutput =
  | { ok: true; appointment: Appointment }
  | { ok: false; reason: "NOT_FOUND" | "NOT_PENDING" | "CONFLICT" }

// One global lock key: the salon has a single appointment capacity
const ACCEPT_LOCK_KEY = 727_001

class DecideAppointmentService extends BaseService<
  DecideAppointmentInput,
  DecideAppointmentOutput
> {
  protected async transaction({
    id,
    decision,
    decidedById,
  }: DecideAppointmentInput): Promise<DecideAppointmentOutput> {
    if (decision === "ACCEPTED") {
      // Serializes concurrent approvals; released automatically at commit/rollback
      await this.database
        .$executeRaw`SELECT pg_advisory_xact_lock(${ACCEPT_LOCK_KEY}::bigint)`
    }

    const appointment = await this.database.appointment.findUnique({
      where: { id },
    })
    if (!appointment) return { ok: false, reason: "NOT_FOUND" }
    if (appointment.status !== "PENDING") {
      return { ok: false, reason: "NOT_PENDING" }
    }

    if (decision === "ACCEPTED") {
      const conflict = await this.database.appointment.findFirst({
        where: {
          status: "ACCEPTED",
          id: { not: id },
          startsAt: { lt: appointment.endsAt },
          endsAt: { gt: appointment.startsAt },
        },
        select: { id: true },
      })
      if (conflict) return { ok: false, reason: "CONFLICT" }
    }

    // Guarded transition: also protects accept-vs-reject races (reject takes no lock)
    const { count } = await this.database.appointment.updateMany({
      where: { id, status: "PENDING" },
      data: { status: decision, decidedById, decisionAt: new Date() },
    })
    if (count === 0) return { ok: false, reason: "NOT_PENDING" }

    return {
      ok: true,
      appointment: await this.database.appointment.findUniqueOrThrow({
        where: { id },
      }),
    }
  }
}

export default DecideAppointmentService
