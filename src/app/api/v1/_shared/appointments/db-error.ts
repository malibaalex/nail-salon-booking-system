const OVERLAP_CONSTRAINT = "Appointment_no_accepted_overlap"
const EXCLUSION_VIOLATION = "23P01" // Postgres SQLSTATE

type ErrorLike = {
  code?: unknown
  meta?: { code?: unknown }
  message?: unknown
  cause?: unknown
}

// Prisma's error shape for raw Postgres errors depends on the driver/adapter,
// so check the SQLSTATE, the constraint name, and walk the cause chain.
export const isOverlapViolation = (error: unknown): boolean => {
  const seen = new Set<unknown>()
  let current = error as ErrorLike | undefined

  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current)
    if (
      current.code === EXCLUSION_VIOLATION ||
      current.meta?.code === EXCLUSION_VIOLATION
    ) {
      return true
    }
    if (
      typeof current.message === "string" &&
      current.message.includes(OVERLAP_CONSTRAINT)
    ) {
      return true
    }
    current = current.cause as ErrorLike | undefined
  }
  return false
}
