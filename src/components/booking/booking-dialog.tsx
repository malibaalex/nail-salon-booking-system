"use client"

import { useEffect, useState } from "react"
import { usePublicServices } from "@/lib/hooks/use-public-service"
import { toStartsAt } from "@/lib/core/utils/client/book-rule"
import type { PublicAppointment } from "@/lib/types/appointment"
import BookingDone from "./booking-done"
import DetailsStep, { type Details } from "./details-step"
import ScheduleStep from "./schedule-step"
import ServicePicker from "./service-picker"
import ServiceSummary from "./service-summary"

type Props = { open: boolean; initialServiceId: string; onClose: () => void }
type Step = "service" | "details" | "schedule"

const STEPS: Step[] = ["service", "details", "schedule"]
const TITLES: Record<Step, string> = {
  service: "Choose a service",
  details: "Your details",
  schedule: "Pick a day & time",
}

// Mounted only while open: services load on demand and state resets each time.
const BookingDialog = ({ open, ...rest }: Props) =>
  open ? <BookingDialogContent {...rest} /> : null

const BookingDialogContent = ({
  initialServiceId,
  onClose,
}: Omit<Props, "open">) => {
  const { services, loading, error } = usePublicServices({
    page: 1,
    pageSize: 50,
  })

  const [currentStep, setStep] = useState<Step>(
    initialServiceId ? "details" : "service",
  )
  const [serviceId, setServiceId] = useState(initialServiceId)
  const [details, setDetails] = useState<Details>({
    name: "",
    phone: "",
    email: "",
  })
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<PublicAppointment | null>(null)

  const selected = services.find((s) => s.id === serviceId)

  // A preselected id that doesn't exist (or is inactive) falls back to the
  // picker. Derived during render, so no effect and no extra render.
  const invalidPreselect = !loading && serviceId !== "" && !selected
  const step: Step = invalidPreselect ? "service" : currentStep
  const stepIndex = STEPS.indexOf(step)

  // Escape to close + lock page scroll (syncs with the DOM, so an effect is right)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const selectService = (id: string) => {
    setServiceId(id)
    setStep("service") // drop the stale "details" step from an invalid preselect
    setDate("")
    setTime("") // durations differ, so the old slot may not fit anymore
  }

  const submit = async () => {
    if (!selected || !date || !time) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selected.id,
          customerName: details.name.trim(),
          customerPhone: details.phone.trim(),
          customerEmail: details.email.trim() || null,
          startsAt: toStartsAt(date, time),
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(
          body?.error ?? "Could not send your request. Please try again.",
        )
      }
      setResult(await res.json())
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Something went wrong.")
    } finally {
      setSubmitting(false)
    }
  }

  const primaryClass =
    "h-11 flex-1 bg-primary px-6 text-sm font-medium text-white transition-opacity disabled:opacity-40"

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book an appointment"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94svh] w-full max-w-lg flex-col overflow-hidden bg-background shadow-2xl"
      >
        {result ? (
          <BookingDone appointment={result} onClose={onClose} />
        ) : (
          <>
            {/* Header */}
            <div className="border-b border-line px-5 pb-3 pt-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    Step {stepIndex + 1} of {STEPS.length}
                  </p>
                  <h2 className="mt-0.5 font-brand text-2xl font-medium leading-none text-foreground">
                    {TITLES[step]}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="-mr-1 p-1 text-xl leading-none text-subtle hover:text-foreground"
                >
                  ×
                </button>
              </div>
              <div className="mt-3 flex gap-1.5">
                {STEPS.map((s, i) => (
                  <div
                    key={s}
                    className={`h-1 flex-1 transition-colors ${
                      i <= stepIndex ? "bg-accent" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Selected service strip (steps 2 and 3) */}
            {step !== "service" && selected && (
              <ServiceSummary
                service={selected}
                onChange={
                  step === "details" ? () => setStep("service") : undefined
                }
              />
            )}

            {/* Body (scrolls only as a safety net, e.g. keyboard open) */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {step === "service" && (
                <ServicePicker
                  services={services}
                  loading={loading}
                  error={error}
                  selectedId={serviceId}
                  onSelect={selectService}
                />
              )}

              {step === "details" && (
                <DetailsStep
                  value={details}
                  onChange={setDetails}
                  onSubmit={() => setStep("schedule")}
                />
              )}

              {step === "schedule" && selected && (
                <ScheduleStep
                  durationMinutes={selected.durationMinutes}
                  date={date}
                  time={time}
                  onDate={(d) => {
                    setDate(d)
                    setTime("")
                  }}
                  onTime={setTime}
                />
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-line px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
              {submitError && (
                <p className="mb-2 text-sm text-red-600">{submitError}</p>
              )}
              <div className="flex gap-3">
                {step !== "service" && (
                  <button
                    type="button"
                    onClick={() => setStep(STEPS[stepIndex - 1])}
                    className="h-11 border border-line px-5 text-sm font-medium text-foreground hover:border-accent"
                  >
                    Back
                  </button>
                )}

                {step === "service" && (
                  <button
                    type="button"
                    disabled={!selected}
                    onClick={() => setStep("details")}
                    className={primaryClass}
                  >
                    Continue
                  </button>
                )}
                {step === "details" && (
                  <button
                    type="submit"
                    form="details-form"
                    className={primaryClass}
                  >
                    Continue
                  </button>
                )}
                {step === "schedule" && (
                  <button
                    type="button"
                    disabled={!date || !time || submitting}
                    onClick={submit}
                    className={primaryClass}
                  >
                    {submitting ? "Sending..." : "Request appointment"}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default BookingDialog
