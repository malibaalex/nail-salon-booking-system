import Navbar from "./_components/layout/navbar"
import HeroSection from "./_components/sections/hero-section"
import ServicesSection from "./_components/sections/services-section"

const HomePage = () => {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection />
      </main>
    </>
  )
}

export default HomePage
