import { formatStartsAt } from "@/lib/core/utils/client/book-rule"
import { PublicAppointment } from "@/lib/types/appointment"

const BookingDone = ({
  appointment,
  onClose,
}: {
  appointment: PublicAppointment
  onClose: () => void
}) => (
  <div className="px-5 py-10 text-center">
    <p className="text-sm leading-6 text-subtle">
      We received your request for{" "}
      <span className="font-medium text-foreground">
        {appointment.service.name}
      </span>{" "}
      on{" "}
      <span className="font-medium text-foreground">
        {formatStartsAt(appointment.startsAt)}
      </span>
      . We&apos;ll contact you to confirm.
    </p>
    <div className="mx-auto mt-5 w-fit border border-line bg-surface px-5 py-2.5">
      <p className="text-xs text-subtle">Your reference</p>
      <p className="mt-0.5 font-mono text-lg font-semibold tracking-wider text-foreground">
        {appointment.reference}
      </p>
    </div>
    <button
      type="button"
      onClick={onClose}
      className="mt-7 h-12 bg-primary px-8 text-sm font-medium text-white"
    >
      Close
    </button>
  </div>
)

export default BookingDone
