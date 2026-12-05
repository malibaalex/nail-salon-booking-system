"use client"

import { useState } from "react"
import { ApiError } from "@/lib/api"
import { lookupAppointment } from "@/lib/api/appointments"
import type { PublicAppointment } from "@/lib/types/appointment"
import Button from "@/components/ui/button"

const field =
  "h-11 w-full border border-line bg-surface px-3 text-sm text-foreground"

const LookupForm = ({ onClose }: { onClose: () => void }) => {
  const [reference, setReference] = useState("")
  const [contact, setContact] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<PublicAppointment | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      setResult(await lookupAppointment({ reference, contact }))
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not look up appointment",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-4">
        <input
          required
          placeholder="Reference, e.g. APT-AB12-CD34"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          className={field}
        />
        <input
          required
          placeholder="Phone or email used at booking"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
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

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Checking…" : "Check status"}
        </Button>
      </form>

      {result && (
        <div className="mt-6 border border-line bg-surface p-5">
          <p className="font-mono text-lg text-foreground">
            {result.reference}
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {result.status}
          </p>
          <dl className="mt-4 grid gap-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-subtle">Service</dt>
              <dd>{result.service.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-subtle">Starts</dt>
              <dd>{new Date(result.startsAt).toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-subtle">Ends</dt>
              <dd>{new Date(result.endsAt).toLocaleString()}</dd>
            </div>
          </dl>
          <div className="mt-5 flex justify-end">
            <Button variant="ghost" onClick={onClose} type="button">
              Close
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

export default LookupForm
