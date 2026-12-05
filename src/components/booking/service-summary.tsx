import {
  formatDuration,
  formatPrice,
} from "@/app/dashboard/services/_components/format"
import { Service } from "@/lib/types/service"

const ServiceSummary = ({
  service,
  onChange,
}: {
  service: Service
  onChange?: () => void
}) => (
  <div className="flex items-center justify-between gap-4 border border-line bg-surface px-4 py-2.5">
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-foreground">
        {service.name}
      </p>
      <p className="text-xs text-subtle">
        {formatPrice(service.price, service.currencyCode)} ·{" "}
        {formatDuration(service.durationMinutes)}
      </p>
    </div>
    {onChange && (
      <button
        type="button"
        onClick={onChange}
        className="shrink-0 text-sm font-medium text-accent hover:text-primary"
      >
        Change
      </button>
    )}
  </div>
)

export default ServiceSummary
