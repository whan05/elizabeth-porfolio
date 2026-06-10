import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import PortfolioSection from './sections/PortfolioSection'
import PricingSection from './sections/PricingSection'
import TestimonialsSection from './sections/TestimonialsSection'

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      {/* <PricingSection /> */}
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}

export default HomePage
