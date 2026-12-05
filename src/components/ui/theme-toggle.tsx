"use client"

import { useSyncExternalStore } from "react"
import { SunIcon, MoonIcon } from "@phosphor-icons/react"
import type { Theme } from "@/lib/core/utils/client"

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback)

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  })

  return () => observer.disconnect()
}

const getSnapshot = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light"

const getServerSnapshot = (): Theme => "light"

const ThemeToggle = () => {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"

    document.documentElement.dataset.theme = next

    try {
      localStorage.setItem("theme", next)
    } catch {}
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={toggle}
      className="flex size-9 items-center justify-center rounded-lg text-subtle transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {theme === "dark" ? (
        <MoonIcon size={19} weight="regular" aria-hidden="true" />
      ) : (
        <SunIcon size={19} weight="regular" aria-hidden="true" />
      )}
    </button>
  )
}

export default ThemeToggle
