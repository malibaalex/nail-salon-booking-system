import type { Service } from "@/lib/types/service"
import { formatDuration, formatPrice } from "./format"
import { btn } from "./ui"

type Props = {
  services: Service[]
  busyId: string | null
  dimmed: boolean
  onEdit: (service: Service) => void
  onToggle: (service: Service) => void
}

const th =
  "px-3 pb-1 text-left text-xs font-medium uppercase tracking-wide text-subtle"

const ServicesTable = ({
  services,
  busyId,
  dimmed,
  onEdit,
  onToggle,
}: Props) => (
  <div
    aria-busy={dimmed}
    className={`min-w-0 transition-opacity ${dimmed ? "opacity-60" : ""}`}
  >
    <table className="w-full table-fixed border-separate border-spacing-y-2 text-sm">
      <colgroup>
        <col className="w-[8%]" />
        <col className="w-[32%]" />
        <col className="w-[16%]" />
        <col className="w-[13%]" />
        <col className="w-[12%]" />
        <col className="w-[19%]" />
      </colgroup>

      <thead>
        <tr>
          <th scope="col" className={th}>
            Order
          </th>
          <th scope="col" className={th}>
            Service
          </th>
          <th scope="col" className={th}>
            Price
          </th>
          <th scope="col" className={th}>
            Duration
          </th>
          <th scope="col" className={th}>
            Status
          </th>
          <th scope="col" className={`${th} text-right`}>
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {services.map((service) => {
          const busy = busyId === service.id

          return (
            <tr key={service.id} className="align-middle">
              <td className="rounded-l-xl border-y border-l border-line bg-surface px-3 py-4 text-xs tabular-nums text-subtle">
                {service.sortOrder}
              </td>

              <td className="border-y border-line bg-surface px-3 py-4">
                <p className="break-words font-semibold text-foreground">
                  {service.name}
                </p>
                {service.description && (
                  <p className="mt-1 line-clamp-2 break-words text-xs leading-5 text-subtle">
                    {service.description}
                  </p>
                )}
              </td>

              <td className="border-y border-line bg-surface px-3 py-4 font-semibold tabular-nums text-foreground">
                <span className="break-words">
                  {formatPrice(service.price, service.currencyCode)}
                </span>
              </td>

              <td className="border-y border-line bg-surface px-3 py-4 text-foreground">
                {formatDuration(service.durationMinutes)}
              </td>

              <td className="border-y border-line bg-surface px-3 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    service.isActive
                      ? "bg-primary-tint text-primary"
                      : "bg-muted text-subtle"
                  }`}
                >
                  {service.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="rounded-r-xl border-y border-r border-line bg-surface px-3 py-4">
                <div className="flex flex-wrap justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(service)}
                    className={`${btn.ghost} h-8 px-2.5 text-xs`}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onToggle(service)}
                    className={`h-8 rounded-lg px-2.5 text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 ${
                      service.isActive
                        ? "text-danger hover:bg-danger-tint"
                        : "text-primary hover:bg-primary-tint"
                    }`}
                  >
                    {busy
                      ? "Saving…"
                      : service.isActive
                        ? "Deactivate"
                        : "Activate"}
                  </button>
                </div>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  </div>
)

export default ServicesTable
