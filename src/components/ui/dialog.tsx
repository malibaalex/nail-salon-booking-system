"use client"

import { useEffect, useRef, type ReactNode } from "react"

type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
}

const Dialog = ({
  open,
  onClose,
  title,
  description,
  children,
}: DialogProps) => {
  const ref = useRef<HTMLDialogElement>(null)

  // Sync React state → native dialog. showModal() gives focus trap + Esc.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  // Native close (Esc / backdrop) → notify React.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handle = () => onClose()
    el.addEventListener("close", handle)
    return () => el.removeEventListener("close", handle)
  }, [onClose])

  // Click outside the panel closes (clicks land on the dialog itself,
  // not on children, because the panel stops propagation).
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      aria-describedby={description ? "dialog-description" : undefined}
      className="m-auto w-full max-w-lg border border-line bg-surface p-0 text-foreground backdrop:bg-foreground/40 backdrop:backdrop-blur-sm open:block"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="dialog-title"
              className="font-display text-2xl tracking-tight text-foreground"
            >
              {title}
            </h2>
            {description && (
              <p id="dialog-description" className="mt-1 text-sm text-subtle">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-1 -mt-1 shrink-0 p-2 text-subtle transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  )
}

export default Dialog
