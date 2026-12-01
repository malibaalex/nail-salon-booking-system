import { z } from "zod"

// Decimal as a string avoids float rounding; max 8 digits + 2 decimals (Decimal(10,2))
const price = z
  .string()
  .trim()
  .regex(/^\d{1,8}(\.\d{1,2})?$/, "Invalid price")
  .refine((v) => Number(v) > 0, "Price must be greater than 0")

const base = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).nullable(),
  imageUrl: z.url().nullable(),
  sortOrder: z.number().int().min(0).max(10_000),
  price,
  currencyCode: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{3}$/, "Must be a 3-letter currency code")
    .toUpperCase(),
  durationMinutes: z
    .number()
    .int()
    .min(5)
    .max(24 * 60),
  isActive: z.boolean(),
})

const Pagination = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
})

export const ServiceSchema = {
  Create: base
    .partial({
      description: true,
      imageUrl: true,
      sortOrder: true,
      isActive: true,
    })
    .strict(),

  Update: base
    .partial()
    .strict()
    .refine((v) => Object.keys(v).length > 0, "At least one field is required"),

  Query: Pagination.extend({
    status: z.enum(["all", "active", "inactive"]).default("all"),
  }),

  PublicQuery: Pagination,
}
