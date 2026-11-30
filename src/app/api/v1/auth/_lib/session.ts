import type { NextRequest } from "next/server"
import { env } from "@/lib/core/utils/env/server"
import {
  clearAuthCookies,
  extractAccess,
  hashRefresh,
  setAccessCookie,
  setRefreshCookie,
  signAccess,
  signRefresh,
  verifyAccess,
  verifyRefresh,
} from "@/lib/core/utils/server"
import type { RefreshTokenStore } from "./stores"

const refreshExpiry = () =>
  new Date(Date.now() + env.JWT_REFRESH_SECRET_KEY_EXPIRES_IN * 1000)

export class Session {
  constructor(private readonly tokens: RefreshTokenStore) {}

  async getUserId(req: NextRequest): Promise<string | null> {
    const extracted = extractAccess(req)
    if (!extracted) return null

    const claims = await verifyAccess(extracted.token)
    return typeof claims?.sub === "string" ? claims.sub : null
  }

  // Only called after the refresh token has been persisted
  private async setCookies(userId: string, email: string, refresh: string) {
    await setAccessCookie(await signAccess({ sub: userId, email }))
    await setRefreshCookie(refresh)
  }

  // Login persists a fresh refresh token and sets both cookies
  async issueSession(userId: string, email: string) {
    const refresh = await signRefresh({ sub: userId })
    await this.tokens.Save.call({
      userId,
      token: await hashRefresh(refresh),
      expiresAt: refreshExpiry(),
    })
    await this.setCookies(userId, email, refresh)
  }

  // Refresh: verifies the token, checks the user is still active, atomically
  // swaps the token and renews both cookies. Returns the userId or null.
  async refresh(
    oldRefresh: string,
    loadUser: (
      id: string,
    ) => Promise<{ id: string; email: string; isActive: boolean } | null>,
  ) {
    const claims = await verifyRefresh(oldRefresh)
    if (!claims?.sub) return null
    const user = await loadUser(claims.sub)
    if (!user?.isActive) return null
    const refresh = await signRefresh({ sub: user.id })
    const rotated = await this.tokens.Rotate.call({
      userId: user.id,
      oldTokenHash: await hashRefresh(oldRefresh),
      newTokenHash: await hashRefresh(refresh),
      expiresAt: refreshExpiry(),
    })
    if (!rotated) return null
    await this.setCookies(user.id, user.email, refresh)
    return user.id
  }

  // Logout: revokes the token if one was sent, and always clears the cookies
  async endSession(token: string | null) {
    if (token) await this.tokens.Revoke.call(await hashRefresh(token))
    await clearAuthCookies()
  }
}
