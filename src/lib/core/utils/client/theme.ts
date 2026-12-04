export type Theme = "light" | "dark"

export const getStoredTheme = (): Theme => {
  if (typeof window === "undefined") return "light"

  try {
    const stored = localStorage.getItem("theme")

    if (stored === "dark" || stored === "light") {
      return stored
    }
  } catch {
    // Fall back to the current document theme.
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

export const applyTheme = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme

  try {
    localStorage.setItem("theme", theme)
  } catch {
    // The theme still applies for the current session.
  }
}
