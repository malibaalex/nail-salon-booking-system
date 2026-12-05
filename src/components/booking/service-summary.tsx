import {
  formatDuration,
  formatPrice,
} from "@/app/dashboard/services/_components/format"
import type { Service } from "@/lib/types/service"

type Props = { service: Service; onChange?: () => void }

const ServiceSummary = ({ service, onChange }: Props) => (
  <div className="flex items-center justify-between gap-4 border-b border-line bg-muted/40 px-5 py-2">
    <p className="min-w-0 truncate text-xs text-foreground">
      <span className="font-semibold">{service.name}</span>
      <span className="text-subtle">
        {" "}
        · {formatPrice(service.price, service.currencyCode)} ·{" "}
        {formatDuration(service.durationMinutes)}
      </span>
    </p>
    {onChange && (
      <button
        type="button"
        onClick={onChange}
        className="shrink-0 text-xs font-medium text-accent hover:text-primary"
      >
        Change
      </button>
    )}
  </div>
)

export default ServiceSummary
