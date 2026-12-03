import { z } from "zod"
import { IdSchema } from "./validator-id"
import { Pagination } from "./validator-pagination"

// Create and lookup use the same normalization, so what was stored always matches
const normalizePhone = (v: string) => v.replace(/[\s\-().]/g, "")

const phone = z
  .string()
  .trim()
  .transform(normalizePhone)
  .pipe(
    z
      .string()
      .regex(
        /^\+[1-9]\d{6,14}$/,
        "Use international format, e.g. +256700000000",
      ),
  )

const email = z.string().trim().toLowerCase().pipe(z.email())

export const AppointmentSchema = {
  Create: z
    .object({
      serviceId: IdSchema,
      customerName: z.string().trim().min(2).max(120),
      customerPhone: phone,
      customerEmail: email.optional(),
      startsAt: z.iso
        .datetime({ offset: true })
        .transform((v) => new Date(v))
        .refine((d) => d.getTime() > Date.now(), "Must be in the future"),
    })
    .strict(),

  Lookup: z
    .object({
      reference: z
        .string()
        .trim()
        .toUpperCase()
        .regex(/^APT-[A-Z0-9]{4}-[A-Z0-9]{4}$/, "Invalid reference"),
      // Phone or email used at booking. No format error: a wrong value
      // simply matches nothing, which reveals nothing.
      contact: z
        .string()
        .trim()
        .min(1)
        .max(254)
        .transform((v) =>
          v.includes("@") ? v.toLowerCase() : normalizePhone(v),
        ),
    })
    .strict(),

  Query: Pagination.extend({
    status: z.enum(["all", "PENDING", "ACCEPTED", "REJECTED"]).default("all"),
  }),

  UpcomingQuery: Pagination,
}
