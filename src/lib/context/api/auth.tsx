"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import {
  changePassword,
  getMe,
  login,
  logout,
  type ChangePasswordInput,
  type SignInInput,
} from "@/lib/api/auth"
import { ApiError } from "@/lib/api"
import { Admin } from "@/lib/types/user"

type AuthContextType = {
  admin: Admin | null
  loading: boolean
  initialized: boolean
  login: (payload: SignInInput) => Promise<void>
  logout: () => Promise<void>
  changePassword: (payload: ChangePasswordInput) => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [loading, setLoading] = useState(true)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    let active = true

    const restoreSession = async () => {
      try {
        // api() calls /api/v1/auth/refresh once on 401 and retries /api/v1/auth/me
        const me = await getMe()
        if (active) setAdmin(me)
      } catch {
        if (active) setAdmin(null)
      } finally {
        if (active) {
          setLoading(false)
          setInitialized(true)
        }
      }
    }

    restoreSession()
    return () => {
      active = false
    }
  }, [])

  const handleLogin = useCallback(async (payload: SignInInput) => {
    setLoading(true)
    try {
      await login(payload)
      setAdmin(await getMe())
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLogout = useCallback(async () => {
    try {
      await logout()
    } finally {
      // Clear local state even if the request fails (offline, expired, etc.)
      setAdmin(null)
    }
  }, [])

  const handleChangePassword = useCallback(
    async (payload: ChangePasswordInput) => {
      try {
        // The server re-issues the session cookies on success, so no getMe() needed.
        // Deliberately not toggling `loading`: it would unmount/flash the app shell.
        await changePassword(payload)
      } catch (error) {
        // A wrong current password is a 400. A 401 here means the session is
        // truly dead (the refresh retry already failed), so sign out locally.
        if (error instanceof ApiError && error.status === 401) setAdmin(null)
        throw error
      }
    },
    [],
  )

  const value = useMemo(
    () => ({
      admin,
      loading,
      initialized,
      login: handleLogin,
      logout: handleLogout,
      changePassword: handleChangePassword,
    }),
    [
      admin,
      loading,
      initialized,
      handleLogin,
      handleLogout,
      handleChangePassword,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return ctx
}
