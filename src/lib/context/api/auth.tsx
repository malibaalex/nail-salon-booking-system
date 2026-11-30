"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { getMe, login, type SignInInput } from "@/lib/api/auth"
import { Admin } from "@/lib/types/user"

type AuthContextType = {
  admin: Admin | null
  loading: boolean
  initialized: boolean
  login: (payload: SignInInput) => Promise<void>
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

  const handleLogin = async (payload: SignInInput) => {
    setLoading(true)
    try {
      await login(payload)
      const me = await getMe()
      setAdmin(me)
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        initialized,
        login: handleLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return ctx
}
