"use client"

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { type Theme, getStoredTheme, applyTheme } from "@/lib/core/utils/client"

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const listeners = new Set<() => void>()

const notifyListeners = () => {
  listeners.forEach((listener) => listener())
}

const subscribe = (callback: () => void) => {
  listeners.add(callback)

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== "theme" && event.key !== null) return

    applyTheme(getStoredTheme())
    callback()
  }

  window.addEventListener("storage", handleStorage)

  return () => {
    listeners.delete(callback)
    window.removeEventListener("storage", handleStorage)
  }
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    getStoredTheme,
    () => "light",
  )

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"

    applyTheme(next)
    notifyListeners()
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }

  return context
}
