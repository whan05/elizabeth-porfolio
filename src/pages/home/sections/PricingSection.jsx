import PricingCard from '../../../components/cards/PricingCard'
import SectionTitle from '../../../components/ui/SectionTitle'
import { pricingPlans } from '../../../content/siteContent'

function PricingSection() {
  return (
    <section className="section section--pricing" id="pricing" data-nav-tone="dark" data-section-nav>
      <div className="section__inner">
        <SectionTitle
          eyebrow="Pricing"
          title="Choose the level of creative momentum you need."
          description="Flexible engagement options for founders, studios, and teams ready to sharpen their online presence."
        />
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.title} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
