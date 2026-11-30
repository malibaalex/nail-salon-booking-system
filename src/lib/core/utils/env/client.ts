import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url(),
  // Add future client vars here:
  // NEXT_PUBLIC_APP_NAME: z.string().min(1),
})

// TypeScript forces every key in envSchema to be mapped here
const runtimeEnv: Record<keyof z.input<typeof envSchema>, string | undefined> =
  {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    // NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  }

const parsed = envSchema.safeParse(runtimeEnv)

if (!parsed.success) {
  console.error(
    "Invalid environment variables:",
    z.flattenError(parsed.error).fieldErrors,
  )
  throw new Error("Invalid environment variables")
}

export const env = parsed.data
export type Env = z.infer<typeof envSchema>
