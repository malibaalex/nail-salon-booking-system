"use client"

import { useState } from "react"
import Link from "next/link"
import { ApiError } from "@/lib/api"
import { submitAppointment } from "@/lib/api/appointments"
import { usePublicServices } from "@/lib/hooks/use-public-service"
import type { PublicAppointment } from "@/lib/types/appointment"

const field =
  "h-11 w-full border border-line bg-surface px-3 text-sm text-foreground"

// datetime-local wants "YYYY-MM-DDTHH:mm" in local time
const minDateTime = () => {
  const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  return d.toISOString().slice(0, 16)
}

const BookingForm = ({ initialServiceId }: { initialServiceId: string }) => {
  const { services, loading } = usePublicServices({ page: 1, pageSize: 50 })

  const [serviceId, setServiceId] = useState(initialServiceId)
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [startsAt, setStartsAt] = useState("")

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<PublicAppointment | null>(null)

  const date = new Date(startsAt)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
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
      <div className="mt-8 border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold">Request received</h2>
        <p className="mt-2 text-sm text-subtle">
          Keep your reference. You&apos;ll need it with your phone or email to
          check the status.
        </p>
        <p className="mt-4 font-mono text-2xl tracking-wider">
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
        <Link
          href="/lookup"
          className="mt-6 inline-block text-sm font-medium text-accent hover:text-primary"
        >
          Check appointment status →
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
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
        min={minDateTime()}
        value={startsAt}
        onChange={(e) => setStartsAt(e.target.value)}
        className={field}
      />

      {error && (
        <p className="border border-danger bg-danger-tint px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="bg-primary px-7 py-3.5 text-sm font-medium text-on-primary hover:bg-primary-hover disabled:opacity-50"
      >
        {submitting ? "Submitting…" : "Request appointment"}
      </button>
    </form>
  )
}

export default BookingForm
