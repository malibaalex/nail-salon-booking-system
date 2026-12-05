import Image from "next/image"
import {
  formatDuration,
  formatPrice,
} from "@/app/dashboard/services/_components/format"
import { Service } from "@/lib/types/service"

type Props = {
  service: Service
  selected: boolean
  onSelect: (id: string) => void
}

const ServiceTile = ({ service, selected, onSelect }: Props) => (
  <button
    type="button"
    onClick={() => onSelect(service.id)}
    aria-pressed={selected}
    className={`relative aspect-[3/4] w-40 shrink-0 snap-start overflow-hidden bg-muted text-left transition-all sm:w-44 ${
      selected ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : ""
    }`}
  >
    {service.imageUrl ? (
      <Image
        src={service.imageUrl}
        alt={service.name}
        fill
        unoptimized
        sizes="176px"
        className="object-cover"
      />
    ) : (
      <div className="grid h-full place-items-center text-xs text-subtle">
        Atelier
      </div>
    )}

    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

    {selected && (
      <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-accent text-xs text-white">
        ✓
      </span>
    )}

    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
      <p className="line-clamp-2 text-sm font-semibold leading-tight">
        {service.name}
      </p>
      <p className="mt-1 text-xs opacity-90">
        {formatPrice(service.price, service.currencyCode)} ·{" "}
        {formatDuration(service.durationMinutes)}
      </p>
    </div>
  </button>
)

export default ServiceTile
