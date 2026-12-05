"use client"

import { useState } from "react"
import Dialog from "@/components/ui/dialog"
import Button from "@/components/ui/button"
import LookupForm from "../../../../components/ui/lookup-form"

const LookupSection = () => {
  const [open, setOpen] = useState(false)

  return (
    <section
      id="lookup"
      className="border-t border-line bg-surface px-5 py-16 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Check your appointment
          </h2>
          <p className="mt-1 text-sm text-subtle">
            Already booked? Look up your request with the reference we sent you.
          </p>
        </div>
        <Button variant="ghost" onClick={() => setOpen(true)} className="w-fit">
          Check status
        </Button>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Check your appointment"
        description="Enter the reference from your confirmation."
      >
        <LookupForm onClose={() => setOpen(false)} />
      </Dialog>
    </section>
  )
}

export default LookupSection
