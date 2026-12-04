"use client"

import { useState } from "react"
import Dialog from "@/components/ui/dialog"
import BookingForm from "./booking-form"
import LookupForm from "./lookup-form"

type Tab = "book" | "lookup"

type BookingDialogProps = {
  open: boolean
  initialServiceId: string
  onClose: () => void
}

const BookingDialog = ({
  open,
  initialServiceId,
  onClose,
}: BookingDialogProps) => {
  const [tab, setTab] = useState<Tab>("book")

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={
        tab === "book" ? "Book your appointment" : "Check your appointment"
      }
      description={
        tab === "book"
          ? "Choose a treatment and a time that works for you."
          : "Enter the reference from your confirmation."
      }
    >
      <div
        role="tablist"
        aria-label="Appointment actions"
        className="mb-6 flex gap-6 border-b border-line"
      >
        <button
          role="tab"
          aria-selected={tab === "book"}
          onClick={() => setTab("book")}
          className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
            tab === "book"
              ? "border-accent text-foreground"
              : "border-transparent text-subtle hover:text-foreground"
          }`}
        >
          Book
        </button>
        <button
          role="tab"
          aria-selected={tab === "lookup"}
          onClick={() => setTab("lookup")}
          className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
            tab === "lookup"
              ? "border-accent text-foreground"
              : "border-transparent text-subtle hover:text-foreground"
          }`}
        >
          Check status
        </button>
      </div>

      <div role="tabpanel">
        {tab === "book" ? (
          <BookingForm
            initialServiceId={initialServiceId}
            onClose={onClose}
            onSwitchToLookup={() => setTab("lookup")}
          />
        ) : (
          <LookupForm onClose={onClose} />
        )}
      </div>
    </Dialog>
  )
}

export default BookingDialog
