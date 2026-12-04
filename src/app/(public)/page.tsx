import Link from "next/link"
import Navbar from "./_components/layout/navbar/navbar"
import HeroSection from "./_components/sections/hero-section"
import ServicesSection from "./_components/sections/services-section"
import AboutSection from "./_components/sections/about-us-section"
import Footer from "./_components/layout/footer"
import ContactSection from "./_components/sections/contact-us-section"

const BookingStatusSection = () => (
  <section className="bg-surface px-5 py-16 sm:px-8 lg:px-12">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Already booked?
        </h2>
        <p className="mt-2 text-sm leading-7 text-subtle sm:text-base">
          Enter your reference and the phone or email you booked with to see
          whether your appointment has been accepted.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Link
          href="/lookup"
          className="border border-line-strong px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Check appointment status
        </Link>
        <Link
          href="/book"
          className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
        >
          Book a new appointment
        </Link>
      </div>
    </div>
  </section>
)

const HomePage = () => {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection />
        <BookingStatusSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}

export default HomePage
