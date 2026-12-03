/* eslint-disable @next/next/no-img-element */

import Link from "next/link"

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div className="max-w-xl">
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            Beautiful nails.
            <span className="text-accent"> A moment just for you.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-subtle sm:text-lg">
            Professional nail care in a space designed around you.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/book"
              className="bg-primary px-7 py-3.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
            >
              Book your appointment
            </Link>

            <Link
              href="/services"
              className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
            >
              Explore our services
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img
              src="/images/hero-nails.jpg"
              alt="Professional nail treatment at Atelier Nail Studio"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
