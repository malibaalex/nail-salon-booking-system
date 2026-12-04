"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePublicServices } from "@/lib/hooks/use-public-service"
import BookingDialog from "../ui/booking-dialog"

const formatPrice = (price: string, currencyCode: string) => {
  const amount = Number(price)
  if (!Number.isFinite(amount)) return `${currencyCode} ${price}`
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 2,
  }).format(amount)
}

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const remaining = minutes % 60
  if (hours === 0) return `${minutes} min`
  if (remaining === 0) return `${hours} hr`
  return `${hours} hr ${remaining} min`
}

const ServicesSection = () => {
  const { services, loading, error } = usePublicServices({
    page: 1,
    pageSize: 6,
  })

  // Which service (if any) is being booked. null = dialog closed.
  const [bookingServiceId, setBookingServiceId] = useState<string | null>(null)

  return (
    <section id="services" className="bg-muted/30 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What we offer
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
              Services designed around you
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-subtle sm:text-base">
              Discover our treatments and find the perfect service for your next
              moment of self-care.
            </p>
          </div>
          <Link
            href="/services"
            className="w-fit text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
          >
            View all services
          </Link>
        </div>

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-surface">
                <div className="aspect-[4/3] bg-muted" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 bg-muted" />
                  <div className="h-4 w-full bg-muted" />
                  <div className="h-4 w-1/3 bg-muted" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="border border-line bg-surface px-6 py-12 text-center">
            <p className="text-sm text-subtle">{error}</p>
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="border border-line bg-surface px-6 py-12 text-center">
            <h3 className="font-medium text-foreground">
              Services coming soon
            </h3>
            <p className="mt-2 text-sm text-subtle">
              We are preparing our treatments. Please check back soon.
            </p>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group overflow-hidden border border-line bg-surface transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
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
                    <div className="grid h-full place-items-center text-subtle">
                      <span className="text-sm">Atelier Nail Studio</span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-subtle">
                      {service.description}
                    </p>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <p className="text-lg font-semibold text-foreground">
                        {formatPrice(service.price, service.currencyCode)}
                      </p>
                      <p className="mt-1 text-xs text-subtle">
                        {formatDuration(service.durationMinutes)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setBookingServiceId(service.id)}
                      className="text-sm font-medium text-accent transition-colors hover:text-primary"
                    >
                      Book now →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <BookingDialog
        open={bookingServiceId !== null}
        initialServiceId={bookingServiceId ?? ""}
        onClose={() => setBookingServiceId(null)}
      />
    </section>
  )
}

export default ServicesSection
