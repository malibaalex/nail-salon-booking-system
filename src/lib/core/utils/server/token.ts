import { JWTPayload, jwtVerify, SignJWT } from "jose"
import { AccessPayload, RefreshPayload } from "../../../types/user"
import { env } from "../env/server"

const ALG = "HS256"
const encoder = new TextEncoder()

export type ExtractResult = {
  token: string
  source: "cookie" | "header"
}

// Minimal request shape: works with NextRequest and the standard Request
type RequestLike = {
  headers: Headers
  cookies?: { get: (name: string) => { value: string } | undefined }
}

const sign = (
  payload: JWTPayload,
  secret: string,
  expiresInSeconds: number,
  jti?: string,
) => {
  const nowSeconds = Math.floor(Date.now() / 1000)
  const jwt = new SignJWT(payload)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt(nowSeconds)
    .setExpirationTime(nowSeconds + expiresInSeconds)

  if (jti) jwt.setJti(jti)

  return jwt.sign(encoder.encode(secret))
}

const verify = async <T extends JWTPayload>(token: string, secret: string) => {
  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret), {
      algorithms: [ALG], // pin the algorithm
    })

    return payload as T
  } catch {
    return null
  }
}

// Access token
/** Signs a short-lived JWT access token. */
const signAccess = (payload: AccessPayload): Promise<string> =>
  sign(payload, env.JWT_ACCESS_SECRET_KEY, env.JWT_ACCESS_SECRET_KEY_EXPIRES_IN)

/** Verifies a JWT access token and returns its payload.  */
const verifyAccess = (token: string) => verify(token, env.JWT_ACCESS_SECRET_KEY)

/** Extracts the access token from a request (cookie first, then Bearer header). */
const extractAccess = (req: RequestLike): ExtractResult | null => {
  const fromCookie = req.cookies?.get("access_token")?.value
  if (fromCookie) return { token: fromCookie, source: "cookie" }

  const authorization = req.headers.get("authorization") ?? ""
  if (authorization.startsWith("Bearer ")) {
    return { token: authorization.slice(7), source: "header" }
  }

  return null
}

// Refresh token
/** Signs a long-lived JWT refresh token with a unique `jti` for rotation. */
const signRefresh = (payload: RefreshPayload): Promise<string> =>
  sign(
    payload,
    env.JWT_REFRESH_SECRET_KEY,
    env.JWT_REFRESH_SECRET_KEY_EXPIRES_IN,
    crypto.randomUUID(),
  )

/** Verifies a JWT refresh token and returns its payload.  */
const verifyRefresh = (token: string) =>
  verify(token, env.JWT_REFRESH_SECRET_KEY)

/** Reads the refresh token from the cookie. */
const extractRefresh = (req: RequestLike): string | null =>
  req.cookies?.get("refresh_token")?.value ?? null

/** SHA-256 hex of a refresh token for DB storage (Web Crypto, so it's Edge-safe). */
const hashRefresh = async (token: string): Promise<string> => {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(token))
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

export {
  signAccess,
  verifyAccess,
  extractAccess,
  signRefresh,
  verifyRefresh,
  extractRefresh,
  hashRefresh,
}
