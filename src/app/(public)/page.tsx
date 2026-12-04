import Link from "next/link"
import Navbar from "./_components/layout/navbar/navbar"
import HeroSection from "./_components/sections/hero-section"
import ServicesSection from "./_components/sections/services-section"
import AboutSection from "./_components/sections/about-us-section"
import Footer from "./_components/layout/footer"
import ContactSection from "./_components/sections/contact-us-section"
import LookupSection from "./_components/sections/lookup-section"

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <LookupSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
export default HomePage
