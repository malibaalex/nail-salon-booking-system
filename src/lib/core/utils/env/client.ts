import "server-only"
import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url(),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error(
    "Invalid environment variables:",
    z.flattenError(parsed.error).fieldErrors,
  )
  throw new Error("Invalid environment variables")
}

/**
 * Validated and strictly typed server environment.
 * Import this instead of reading process.env anywhere in the backend.
 */
export const env = parsed.data

export type Env = z.infer<typeof envSchema>
