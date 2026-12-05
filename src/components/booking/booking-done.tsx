import Button from "@/components/ui/button"
import CopyButton from "@/components/ui/copy-button"
import { formatStartsAt } from "@/lib/core/utils/client/book-rule"
import type { PublicAppointment } from "@/lib/types/appointment"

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
      <div className="mt-0.5 flex items-center justify-center gap-4">
        <p className="select-all font-mono text-lg font-semibold tracking-wider text-foreground">
          {appointment.reference}
        </p>
        <CopyButton value={appointment.reference} />
      </div>
    </div>

    <p className="mt-3 text-xs text-subtle">
      Keep this reference. You&apos;ll need it to check your request.
    </p>

    <Button type="button" size="lg" onClick={onClose} className="mt-7 px-8">
      Close
    </Button>
  </div>
)

export default BookingDone
