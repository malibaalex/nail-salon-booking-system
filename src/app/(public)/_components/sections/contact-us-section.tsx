const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-muted/50 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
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

          <div className="max-w-md lg:pb-2">
            <p className="text-sm leading-7 text-subtle sm:text-base">
              Have a question or need more information? Get in touch with
              Atelier Nails. We&apos;re happy to help.
            </p>
          </div>
        </div>

        <div className="mt-9 border-t border-line pt-5">
          <p className="text-xs leading-5 text-subtle">
            Contact details coming soon.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
