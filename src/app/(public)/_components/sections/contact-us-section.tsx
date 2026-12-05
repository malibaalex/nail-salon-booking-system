import Reveal from "@/components/ui/reveal"

const details = [
  {
    label: "Visit",
    value: "123 Your Street, Your City, Your Country",
    // href: add a Google Maps link once you have the real address
  },
  {
    label: "Call",
    value: "+000 000 000 000",
    href: "tel:+000000000000",
  },
  {
    label: "Email",
    value: "hello@example.com",
    href: "mailto:hello@example.com",
  },
  {
    label: "Hours",
    value: "Mon to Fri, 9:00 AM to 6:00 PM",
    note: "Closed on weekends",
  },
]

const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-background px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary sm:text-xs">
            Get in touch
          </p>

          <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
            <h2
              id="contact-heading"
              className="max-w-xl font-brand text-[clamp(2.8rem,7vw,5rem)] font-medium leading-[0.92] tracking-[-0.045em] text-foreground"
            >
              We&apos;d love to
              <span className="block italic text-accent">hear from you.</span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-subtle sm:text-base lg:pb-2">
              Have a question or need more information? Get in touch with
              Atelier Nails. We&apos;re happy to help.
            </p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <dl className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2 xl:grid-cols-4">
            {details.map((item) => (
              <div
                key={item.label}
                className="min-w-0 border-b border-line py-5 xl:border-b-0"
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-subtle">
                  {item.label}
                </dt>
                <dd className="mt-2 break-words text-sm font-medium leading-6 text-foreground sm:text-base">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="transition-colors hover:text-primary"
                      {...(item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                  {item.note && (
                    <span className="block text-xs font-normal text-subtle">
                      {item.note}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactSection
