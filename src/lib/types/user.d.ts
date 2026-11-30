import type { JWTPayload } from "jose"

export type AccessPayload = {
  sub: string // staff id
  email: string
}

export type RefreshPayload = {
  sub: string // staff id
}

export type VerifiedAccessPayload = JWTPayload & AccessPayload
export type VerifiedRefreshPayload = JWTPayload &
  RefreshPayload & { jti: string }

// Public user returned by /me (mirrors AuthHelper.publicUser on the backend)
export type Admin = {
  id: string
  email: string
  fullName: string
  isActive: boolean
}
