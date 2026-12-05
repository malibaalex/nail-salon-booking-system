"use client"

import Image from "next/image"
import Button from "@/components/ui/button"
import {
  formatDuration,
  formatPrice,
} from "@/app/dashboard/services/_components/format"
import type { Service } from "@/lib/types/service"

type Props = {
  service: Service
  onBook: (serviceId: string) => void
}

const ServiceCard = ({ service, onBook }: Props) => (
  <article className="group relative aspect-[4/5] w-full overflow-hidden bg-muted">
    {service.imageUrl ? (
      <Image
        src={service.imageUrl}
        alt={service.name}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    ) : (
      <div className="grid h-full place-items-center text-sm text-subtle">
        Atelier Nail Studio
      </div>
    )}

    {/* Readability gradient for the text over the image */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
      <h3 className="line-clamp-2 text-xl font-semibold leading-tight">
        {service.name}
      </h3>

      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <p className="text-lg font-semibold">
            {formatPrice(service.price, service.currencyCode)}
          </p>
          <p className="text-xs text-white/80">
            {formatDuration(service.durationMinutes)}
          </p>
        </div>

        {/* after:* stretches the click area over the whole card */}
        <Button
          type="button"
          size="md"
          onClick={() => onBook(service.id)}
          className="after:absolute after:inset-0"
        >
          Book now
        </Button>
      </div>
    </div>
  </article>
)

export default ServiceCard
