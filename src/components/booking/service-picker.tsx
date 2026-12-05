"use client"

import { useRef } from "react"
import ServiceTile from "./service-tile"
import { Service } from "@/lib/types/service"

type Props = {
  services: Service[]
  loading: boolean
  error: string | null
  selectedId: string
  onSelect: (id: string) => void
}

const ServicePicker = ({
  services,
  loading,
  error,
  selectedId,
  onSelect,
}: Props) => {
  const scroller = useRef<HTMLDivElement>(null)
  const scrollBy = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" })

  if (loading) {
    return (
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] w-40 shrink-0 animate-pulse bg-muted"
          />
        ))}
      </div>
    )
  }
  if (error)
    return <p className="py-10 text-center text-sm text-subtle">{error}</p>
  if (services.length === 0)
    return (
      <p className="py-10 text-center text-sm text-subtle">
        No services available right now.
      </p>
    )

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-subtle">
          {services.length} services · swipe to browse
        </p>
        <div className="hidden gap-2 sm:flex">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scrollBy(dir)}
              aria-label={dir === -1 ? "Scroll left" : "Scroll right"}
              className="h-8 w-8 border border-line text-foreground hover:border-accent"
            >
              {dir === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scroller}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s) => (
          <ServiceTile
            key={s.id}
            service={s}
            selected={s.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

export default ServicePicker
