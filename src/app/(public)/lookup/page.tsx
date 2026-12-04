import Navbar from "../_components/layout/navbar/navbar"
import LookupForm from "./_components/lookup-form"

const LookupPage = () => (
  <>
    <Navbar />
    <main className="mx-auto max-w-xl px-5 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Check your appointment
      </h1>
      <LookupForm />
    </main>
  </>
)

export default LookupPage
