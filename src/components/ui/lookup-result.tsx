import Button from "@/components/ui/button"
import CopyButton from "@/components/ui/copy-button"
import { formatStartsAt, STUDIO_TZ } from "@/lib/core/utils/client/book-rule"
import type {
  AppointmentStatus,
  PublicAppointment,
} from "@/lib/types/appointment"

const STATUS: Record<
  AppointmentStatus,
  { label: string; note: string; badge: string }
> = {
  PENDING: {
    label: "Pending",
    note: "We're reviewing your request and will contact you soon.",
    badge: "bg-muted text-foreground",
  },
  ACCEPTED: {
    label: "Accepted",
    note: "Your appointment is confirmed. See you then!",
    badge: "bg-accent/10 text-accent",
  },
  REJECTED: {
    label: "Not available",
    note: "We couldn't take this slot. Please book another time.",
    badge: "border border-danger bg-danger-tint text-danger",
  },
}

const formatEnd = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: STUDIO_TZ,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso))

type Props = { appointment: PublicAppointment; onClose: () => void }

const LookupResult = ({ appointment, onClose }: Props) => {
  const status = STATUS[appointment.status]

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <p className="select-all truncate font-mono text-lg text-foreground">
            {appointment.reference}
          </p>
          <CopyButton value={appointment.reference} />
        </div>
        <span
          className={`shrink-0 px-3 py-1 text-xs font-semibold ${status.badge}`}
        >
          {status.label}
        </span>
      </div>

      <p className="mt-3 text-sm text-subtle">{status.note}</p>

      <dl className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-subtle">Service</dt>
          <dd className="text-right font-medium text-foreground">
            {appointment.service.name}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-subtle">Starts</dt>
          <dd className="text-right text-foreground">
            {formatStartsAt(appointment.startsAt)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-subtle">Ends</dt>
          <dd className="text-right text-foreground">
            {formatEnd(appointment.endsAt)}
          </dd>
        </div>
      </dl>

      <Button type="button" size="lg" onClick={onClose} className="mt-6 w-full">
        Close
      </Button>
    </div>
  )
}

export default LookupResult
