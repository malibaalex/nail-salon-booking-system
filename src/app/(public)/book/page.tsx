import Navbar from "../_components/layout/navbar/navbar"
import BookingForm from "./_components/booking-form"

const BookPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ serviceId?: string }>
}) => {
  const { serviceId } = await searchParams
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-xl px-5 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">
          Book your appointment
        </h1>
        <BookingForm initialServiceId={serviceId ?? ""} />
      </main>
    </>
  )
}

export default BookPage
