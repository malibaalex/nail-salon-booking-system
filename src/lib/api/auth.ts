import z from "zod"
import { AuthSchema } from "@/app/api/v1/_validators/validator-auth"
import { api, setRefresher, V1_BASE_PATH } from "."
import { Admin } from "../types/user"

const AUTH_BASE = `${V1_BASE_PATH}/auth`

export type SignInInput = z.infer<typeof AuthSchema.SignIn>
export type RefreshInput = z.infer<typeof AuthSchema.Token>

// skipRefresh: a 401 here means wrong credentials, not an expired session
export const login = async (payload: SignInInput): Promise<void> => {
  await api(`${AUTH_BASE}/login`, {
    method: "POST",
    body: payload,
    skipRefresh: true,
  })
}

// skipRefresh: refreshing must never trigger another refresh
export const refresh = async (payload: RefreshInput = {}): Promise<void> => {
  await api(`${AUTH_BASE}/refresh`, {
    method: "POST",
    body: payload,
    skipRefresh: true,
  })
}

export const getMe = (): Promise<Admin> => api<Admin>(`${AUTH_BASE}/me`)

// Plug refresh into api()'s 401 retry. Runs once, when this module is first imported.
setRefresher(async () => {
  try {
    await refresh()
    return true
  } catch {
    return false
  }
})
