import Image from "next/image"
import Link from "next/link"
import Button from "@/components/ui/button"

const HeroSection = () => {
  return (
    <section className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden bg-background text-white lg:text-foreground">
      {/* Mobile and tablet background */}
      <div className="absolute inset-0 -z-10 lg:hidden">
        <Image
          src="/images/atelier-hero.png"
          alt="Editorial beauty portrait showcasing a glossy pink manicure"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#211725]/85 via-[#211725]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211725]/75 via-transparent to-[#211725]/10" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-[1440px] lg:grid-cols-[0.85fr_1.15fr]">
        {/* Content */}
        <div className="flex flex-col justify-end px-5 pb-9 pt-12 sm:px-8 sm:pb-12 lg:justify-center lg:px-10 lg:py-12 xl:px-16">
          <div className="max-w-xl">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75 lg:text-primary">
              Atelier Nail Studio
            </p>

            <h1 className="font-brand text-[clamp(3.25rem,10vw,5.5rem)] font-medium leading-[0.88] tracking-[-0.055em] text-white lg:text-foreground">
              Beautiful nails.
              <span className="mt-2 block font-brand italic text-[#E6C9E4] lg:text-accent">
                A moment just for you.
              </span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/80 lg:mt-5 lg:text-subtle">
              Professional nail care in a space designed around you.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/book" size="lg" className="h-11 px-6">
                Book an appointment
              </Button>

              <Link
                href="#services"
                className="text-sm font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-primary"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop image */}
        <div className="relative hidden min-h-full lg:block">
          <Image
            src="/images/atelier-hero.png"
            alt="Editorial beauty portrait showcasing a glossy pink manicure"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[62%_center]"
          />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
