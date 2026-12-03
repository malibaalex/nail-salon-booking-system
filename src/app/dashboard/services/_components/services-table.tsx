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
  "px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-subtle"

const ServicesTable = ({
  services,
  busyId,
  dimmed,
  onEdit,
  onToggle,
}: Props) => (
  <div
    aria-busy={dimmed}
    className={`overflow-x-auto rounded-lg border border-line bg-surface transition-opacity ${
      dimmed ? "opacity-60" : ""
    }`}
  >
    <table className="w-full min-w-[720px] border-collapse text-sm">
      <thead className="border-b border-line">
        <tr>
          <th scope="col" className={`${th} w-16`}>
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
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {services.map((s) => (
          <tr key={s.id}>
            <td className="px-4 py-3 text-subtle tabular-nums">
              {s.sortOrder}
            </td>
            <td className="max-w-[320px] px-4 py-3">
              <p className="truncate font-medium text-foreground">{s.name}</p>
              {s.description && (
                <p className="truncate text-xs text-subtle">{s.description}</p>
              )}
            </td>
            <td className="px-4 py-3 tabular-nums text-foreground">
              {formatPrice(s.price, s.currencyCode)}
            </td>
            <td className="px-4 py-3 tabular-nums text-foreground">
              {formatDuration(s.durationMinutes)}
            </td>
            <td className="px-4 py-3">
              <span
                className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-medium ${
                  s.isActive
                    ? "bg-primary-tint text-primary"
                    : "bg-muted text-subtle"
                }`}
              >
                {s.isActive ? "Active" : "Inactive"}
              </span>
            </td>
            <td className="px-4 py-3">
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(s)}
                  className={btn.ghost}
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busyId === s.id}
                  onClick={() => onToggle(s)}
                  className={s.isActive ? btn.danger : btn.ghost}
                >
                  {s.isActive ? "Deactivate" : "Activate"}
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default ServicesTable
