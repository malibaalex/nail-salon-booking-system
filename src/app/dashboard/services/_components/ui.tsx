import type { ReactNode } from "react"

const base =
  "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-60"

export const btn = {
  primary: `${base} bg-primary text-on-primary hover:bg-primary-hover`,
  ghost: `${base} border border-line-strong bg-surface text-foreground hover:bg-muted`,
  danger: `${base} border border-line-strong bg-surface text-danger hover:bg-danger-tint`,
}

export const inputClass =
  "h-9 w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-foreground placeholder:text-subtle disabled:opacity-60"

export const Field = ({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string
  htmlFor: string
  hint?: string
  children: ReactNode
}) => (
  <div className="grid gap-1.5">
    <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
      {label}
    </label>
    {children}
    {hint && <p className="text-xs text-subtle">{hint}</p>}
  </div>
)

export const ErrorBanner = ({ children }: { children: ReactNode }) => (
  <p
    role="alert"
    className="rounded-md border border-danger bg-danger-tint px-3 py-2 text-sm text-danger"
  >
    {children}
  </p>
)
