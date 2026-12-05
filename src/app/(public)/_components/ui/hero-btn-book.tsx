"use client"

import { useState } from "react"
import Button from "@/components/ui/button"
import BookingDialog from "@/components/booking/booking-dialog"

const HeroBookButton = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button size="lg" className="h-11 px-6" onClick={() => setOpen(true)}>
        Book an appointment
      </Button>

      <BookingDialog
        open={open}
        initialServiceId=""
        onClose={() => setOpen(false)}
      />
    </>
  )
}

export default HeroBookButton
