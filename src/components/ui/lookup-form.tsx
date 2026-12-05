"use client"

import { type SubmitEvent, useState } from "react"
import { ApiError } from "@/lib/api"
import { lookupAppointment } from "@/lib/api/appointments"
import type { PublicAppointment } from "@/lib/types/appointment"
import Button from "@/components/ui/button"

type FieldErrors = {
  reference?: string
  contact?: string
}

const validate = (reference: string, contact: string): FieldErrors => {
  const errors: FieldErrors = {}

  if (!reference) {
    errors.reference = "Enter your appointment reference."
  }

  if (!contact) {
    errors.contact = "Enter the phone or email you booked with."
  } else if (contact.includes("@")) {
    if (!/^\S+@\S+\.\S+$/.test(contact)) {
      errors.contact = "Enter a valid email address."
    }
  } else if (contact.replace(/\D/g, "").length < 7) {
    errors.contact = "Enter a valid phone number."
  }

  return errors
}

const inputClassName =
  "h-12 w-full rounded-lg border border-line bg-background px-4 text-base text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-subtle/70 hover:border-line-strong focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-danger sm:text-sm"

const LookupForm = ({
  onResult,
}: {
  onResult: (appointment: PublicAppointment) => void
}) => {
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (pending) return

    const data = new FormData(e.currentTarget)
    const reference = String(data.get("reference") ?? "")
      .trim()
      .toUpperCase()
    const contact = String(data.get("contact") ?? "").trim()

    const nextErrors = validate(reference, contact)

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      setError("")
      return
    }

    setError("")
    setFieldErrors({})
    setPending(true)

    try {
      onResult(await lookupAppointment({ reference, contact }))
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "We couldn't find that appointment. Please try again.",
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      className="grid gap-5"
      onSubmit={onSubmit}
      noValidate
      aria-busy={pending}
    >
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-danger/20 bg-danger-tint px-4 py-3 text-sm leading-5 text-danger"
        >
          {error}
        </div>
      )}

      <div className="grid gap-2">
        <label
          htmlFor="reference"
          className="text-[13px] font-semibold text-foreground"
        >
          Reference
        </label>

        <input
          id="reference"
          name="reference"
          type="text"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          placeholder="APT-AB12-CD34"
          disabled={pending}
          aria-invalid={!!fieldErrors.reference}
          aria-describedby={
            fieldErrors.reference ? "reference-error" : undefined
          }
          className={`${inputClassName} font-mono uppercase placeholder:normal-case placeholder:font-sans`}
        />

        {fieldErrors.reference && (
          <p id="reference-error" className="text-xs text-danger">
            {fieldErrors.reference}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label
          htmlFor="contact"
          className="text-[13px] font-semibold text-foreground"
        >
          Phone or email
        </label>

        <input
          id="contact"
          name="contact"
          type="text"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          placeholder="The one you used at booking"
          disabled={pending}
          aria-invalid={!!fieldErrors.contact}
          aria-describedby={fieldErrors.contact ? "contact-error" : undefined}
          className={inputClassName}
        />

        {fieldErrors.contact && (
          <p id="contact-error" className="text-xs text-danger">
            {fieldErrors.contact}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="mt-2 h-12 w-full"
      >
        {pending ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
            Checking…
          </>
        ) : (
          "Check status"
        )}
      </Button>
    </form>
  )
}

export default LookupForm
