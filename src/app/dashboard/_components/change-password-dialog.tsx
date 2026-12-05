"use client"

import { type FormEvent, useRef, useState } from "react"
import { KeyIcon } from "@phosphor-icons/react"
import { ApiError } from "@/lib/api"
import { useAuth } from "@/lib/context/api"

const MIN_LENGTH = 8

type ChangePasswordDialogProps = {
  compact?: boolean
}

const inputClass =
  "h-10 w-full rounded-md border border-line bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:opacity-60"

const errorMessage = (error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status === 429) return "Too many attempts. Try again in a minute."
    if (error.status === 401)
      return "Your session has expired. Please sign in again."
    return error.message
  }
  return "Something went wrong. Please try again."
}

const ChangePasswordDialog = ({
  compact = false,
}: ChangePasswordDialogProps) => {
  const { changePassword } = useAuth()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const open = () => dialogRef.current?.showModal()
  const close = () => dialogRef.current?.close()

  const reset = () => {
    formRef.current?.reset()
    setError(null)
    setSuccess(false)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const currentPassword = String(data.get("currentPassword") ?? "")
    const newPassword = String(data.get("newPassword") ?? "")
    const confirmPassword = String(data.get("confirmPassword") ?? "")

    if (newPassword.length < MIN_LENGTH) {
      return setError(`New password must be at least ${MIN_LENGTH} characters.`)
    }
    if (newPassword !== confirmPassword) {
      return setError("New passwords do not match.")
    }
    if (newPassword === currentPassword) {
      return setError("New password must be different from the current one.")
    }

    setError(null)
    setSubmitting(true)

    try {
      await changePassword({ currentPassword, newPassword })
      formRef.current?.reset()
      setSuccess(true)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Change password"
        title="Change password"
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-subtle transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-offset-2"
      >
        <KeyIcon size={19} weight="regular" />
        {compact ? (
          <span className="hidden lg:inline">Password</span>
        ) : (
          "Change password"
        )}
      </button>

      <dialog
        ref={dialogRef}
        onClose={reset}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-labelledby="change-password-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-line bg-surface p-0 text-foreground backdrop:bg-black/50"
      >
        <div className="grid gap-5 p-6">
          <h2 id="change-password-title" className="text-base font-semibold">
            Change password
          </h2>

          {success ? (
            <div className="grid gap-5">
              <p role="status" className="text-sm text-subtle">
                Your password has been updated.
              </p>
              <button
                type="button"
                onClick={close}
                className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
              >
                Done
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="grid gap-4">
              <label className="grid gap-1.5 text-sm font-medium">
                Current password
                <input
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                  disabled={submitting}
                  className={inputClass}
                />
              </label>

              <label className="grid gap-1.5 text-sm font-medium">
                New password
                <input
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={MIN_LENGTH}
                  required
                  disabled={submitting}
                  className={inputClass}
                />
              </label>

              <label className="grid gap-1.5 text-sm font-medium">
                Confirm new password
                <input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  disabled={submitting}
                  className={inputClass}
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="text-sm text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={close}
                  disabled={submitting}
                  className="h-10 rounded-md border border-line px-4 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-60"
                >
                  {submitting ? "Updating…" : "Update password"}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}

export default ChangePasswordDialog
