"use client"

import { useState } from "react"
import Dialog from "@/components/ui/dialog"
import LookupForm from "@/components/ui/lookup-form"
import LookupResult from "@/components/ui/lookup-result"
import Reveal from "@/components/ui/reveal"
import type { PublicAppointment } from "@/lib/types/appointment"

const LookupSection = () => {
  const [result, setResult] = useState<PublicAppointment | null>(null)

  return (
    <section
      id="lookup"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-aurora px-5 py-20 sm:px-8 lg:px-12"
    >
      {/* Decorative blurred shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 -z-10 size-72 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 size-80 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <div className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Already booked?
            </p>
            <h2 className="mt-3 font-brand text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Check your appointment
            </h2>
            <p className="mt-4 text-sm leading-7 text-subtle sm:text-base">
              Enter the reference we gave you and the phone or email you booked
              with to see where your request stands.
            </p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="overflow-hidden border border-line bg-surface shadow-xl shadow-primary/10">
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <div className="p-5 sm:p-8">
              <LookupForm onResult={setResult} />
            </div>
          </div>
        </Reveal>
      </div>

      <Dialog
        open={result !== null}
        onClose={() => setResult(null)}
        title="Your appointment"
      >
        {result && (
          <LookupResult appointment={result} onClose={() => setResult(null)} />
        )}
      </Dialog>
    </section>
  )
}

export default LookupSection
