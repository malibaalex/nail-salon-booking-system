"use client"

import { useEffect, useState } from "react"
import { ApiError } from "@/lib/api"
import { submitAppointment } from "@/lib/api/appointments"
import { usePublicServices } from "@/lib/hooks/use-public-service"
import type { PublicAppointment } from "@/lib/types/appointment"
import Button from "@/components/ui/button"

const field =
  "h-11 w-full border border-line bg-surface px-3 text-sm text-foreground"

// Local "YYYY-MM-DDTHH:mm" for the datetime-local min attribute.
const nowLocalInputValue = () => {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16)
}

type BookingFormProps = {
  initialServiceId: string
  onClose: () => void
  onSwitchToLookup: () => void
}

const BookingForm = ({
  initialServiceId,
  onClose,
  onSwitchToLookup,
}: BookingFormProps) => {
  const { services, loading } = usePublicServices({ page: 1, pageSize: 50 })

  const [serviceId, setServiceId] = useState(initialServiceId)
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [startsAt, setStartsAt] = useState("")

  // Computed on mount, refreshed each minute so the min never goes stale.
  // Empty string on first paint → no min until the client knows the time.
  const [minStartsAt, setMinStartsAt] = useState("")

  useEffect(() => {
    const update = () => setMinStartsAt(nowLocalInputValue())
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [])

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<PublicAppointment | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const date = new Date(startsAt)
    if (Number.isNaN(date.getTime())) {
      setError("Choose a valid date and time")
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const result = await submitAppointment({
        serviceId,
        customerName,
        customerPhone,
        customerEmail: customerEmail.trim() || undefined,
        startsAt: date.toISOString(),
      })
      setCreated(result)
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not submit appointment",
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (created) {
    return (
      <div>
        <h3 className="text-lg font-semibold text-foreground">
          Request received
        </h3>
        <p className="mt-2 text-sm text-subtle">
          Keep your reference. You&apos;ll need it with your phone or email to
          check the status.
        </p>
        <p className="mt-4 font-mono text-2xl tracking-wider text-foreground">
          {created.reference}
        </p>
        <dl className="mt-4 grid gap-1 text-sm">
          <div className="flex justify-between">
            <dt className="text-subtle">Service</dt>
            <dd>{created.service.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Starts</dt>
            <dd>{new Date(created.startsAt).toLocaleString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Status</dt>
            <dd>{created.status}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose} type="button">
            Close
          </Button>
          <Button onClick={onSwitchToLookup} type="button">
            Check appointment status →
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <select
        required
        value={serviceId}
        onChange={(e) => setServiceId(e.target.value)}
        disabled={loading}
        className={field}
      >
        <option value="">
          {loading ? "Loading services…" : "Choose a service"}
        </option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <input
        required
        minLength={2}
        maxLength={120}
        placeholder="Full name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className={field}
      />
      <input
        required
        type="tel"
        placeholder="Phone, e.g. +256700000000"
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
        className={field}
      />
      <input
        type="email"
        placeholder="Email (optional)"
        value={customerEmail}
        onChange={(e) => setCustomerEmail(e.target.value)}
        className={field}
      />
      <input
        required
        type="datetime-local"
        min={minStartsAt || undefined}
        value={startsAt}
        onChange={(e) => setStartsAt(e.target.value)}
        className={field}
      />

      {error && (
        <p
          role="alert"
          className="border border-danger bg-danger-tint px-4 py-3 text-sm text-danger"
        >
          {error}
        </p>
      )}

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Submitting…" : "Request appointment"}
      </Button>
    </form>
  )
}

export default BookingForm
