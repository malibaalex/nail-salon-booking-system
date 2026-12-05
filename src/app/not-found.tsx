import Link from "next/link"

const NotFound = () => {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-background px-5 py-4 sm:px-8 sm:py-6 lg:px-14 lg:py-8">
      <header className="relative z-10 flex shrink-0 items-center justify-between">
        <Link
          href="/"
          aria-label="Atelier Nails home"
          className="flex w-fit flex-col items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="font-brand text-[27px] font-medium italic leading-[0.85] tracking-[-0.045em] text-brand sm:text-[30px]">
            atelier
          </span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-foreground">
            Nail Studio
          </span>
        </Link>

        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
          404
        </span>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center py-8 sm:py-10 md:grid md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-8 md:py-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex items-center justify-center md:justify-start">
          <p
            aria-label="404"
            className="select-none font-brand text-[clamp(7.5rem,24vw,12rem)] font-medium italic leading-[0.72] tracking-[-0.09em] text-brand md:text-[clamp(9rem,19vw,14rem)] lg:text-[clamp(12rem,18vw,18rem)]"
          >
            404<span className="text-accent">.</span>
          </p>
        </div>

        <div className="mx-auto mt-9 w-full max-w-md text-center md:mx-0 md:mt-0 md:text-left">
          <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-[10px]">
            Page not found
          </p>

          <h1 className="font-brand text-[2rem] font-medium leading-[1.05] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
            This page seems to have gone missing.
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-subtle sm:mt-4 sm:text-sm sm:leading-7 md:mx-0">
            The address may be incorrect, or the page may have moved. Let&apos;s
            get you back to where you need to be.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 md:justify-start lg:mt-8">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:h-12 sm:px-7 sm:text-sm"
            >
              Return to homepage
            </Link>

            <Link
              href="/login"
              className="text-xs font-medium text-foreground underline decoration-line underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              Admin sign in
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 flex shrink-0 items-center justify-between border-t border-line pt-3 sm:pt-4">
        <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-subtle">
          Atelier Nails
        </span>
        <span className="text-[9px] text-subtle sm:text-[10px]">
          Nail Studio
        </span>
      </footer>
    </main>
  )
}

export default NotFound
