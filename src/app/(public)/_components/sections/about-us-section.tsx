import Link from "next/link"

const principles = [
  {
    title: "Personal style",
    description: "Your nails should feel like you.",
  },
  {
    title: "Thoughtful details",
    description: "The little things make the difference.",
  },
  {
    title: "Time for yourself",
    description: "A moment to pause and feel good.",
  },
]

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-background px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-7 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-20">
          {/* Editorial heading */}
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary sm:text-xs">
              A little about us
            </p>

            <h2
              id="about-heading"
              className="max-w-xl font-brand text-[clamp(2.8rem,7vw,5.25rem)] font-medium leading-[0.92] tracking-[-0.045em] text-foreground"
            >
              Beauty is in
              <span className="block italic text-accent">the details.</span>
            </h2>
          </div>

          {/* Brand philosophy */}
          <div className="max-w-lg lg:pb-2">
            <p className="text-sm leading-7 text-subtle sm:text-base">
              At Atelier Nails, we see nail care as more than a finishing touch.
              It is a chance to express your personal style, enjoy the little
              details, and take a moment for yourself.
            </p>

            <Link
              href="#services"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              Discover our services
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Studio principles */}
        <div className="mt-10 grid border-t border-line sm:mt-14 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="flex items-center justify-between gap-5 border-b border-line py-4 md:block md:border-b-0 md:border-r md:px-6 md:py-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <h3 className="shrink-0 font-brand text-xl font-semibold text-foreground sm:text-2xl">
                {principle.title}
              </h3>

              <p className="max-w-[150px] text-right text-xs leading-5 text-subtle md:mt-3 md:max-w-none md:text-left md:text-sm">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
