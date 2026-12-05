"use client"

import { useState } from "react"
import { usePublicServices } from "@/lib/hooks/use-public-service"
import ServiceCard from "@/components/ui/service-card"
import BookingDialog from "@/components/booking/booking-dialog"
import Reveal from "@/components/ui/reveal"

const PREVIEW_COUNT = 3

const ServicesSection = () => {
  const { services, loading, error } = usePublicServices({
    page: 1,
    pageSize: PREVIEW_COUNT,
  })

  // dialog: null = closed, "" = open at step 1, "<id>" = open at step 2
  const [dialogServiceId, setDialogServiceId] = useState<string | null>(null)

  const showSeeMore = !loading && !error && services.length >= PREVIEW_COUNT

  return (
    <section id="services" className="bg-muted/30 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What we offer
            </p>
            <h2 className="mt-3 font-brand text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Services designed around you
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-subtle sm:text-base">
              Discover our treatments and find the perfect service for your next
              moment of self-care.
            </p>
          </div>
        </Reveal>

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: PREVIEW_COUNT }).map((_, i) => (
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
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 200}>
                <ServiceCard service={service} onBook={setDialogServiceId} />
              </Reveal>
            ))}
          </div>
        )}

        {showSeeMore && (
          <Reveal>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setDialogServiceId("")}
                className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
              >
                See all services
              </button>
            </div>
          </Reveal>
        )}
      </div>

      <BookingDialog
        open={dialogServiceId !== null}
        initialServiceId={dialogServiceId ?? ""}
        onClose={() => setDialogServiceId(null)}
      />
    </section>
  )
}

export default ServicesSection
