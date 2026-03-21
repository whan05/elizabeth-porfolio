import TestimonialCard from '../../../components/cards/TestimonialCard'
import SectionTitle from '../../../components/ui/SectionTitle'
import { clientLogos, testimonial } from '../../../content/siteContent'

function TestimonialsSection() {
  return (
    <section className="section section--testimonials" id="clients" data-nav-tone="light" data-section-nav>
      <div className="section__inner">
        <div className="testimonial-layout">
          <SectionTitle
            eyebrow="Clients"
            title="Need a site that feels premium without losing its spark?"
            description="Design for brands that want confidence, contrast, and a more memorable first impression."
          />
          <TestimonialCard {...testimonial} />
        </div>
        <div className="logo-strip reveal" aria-label="Selected client names">
          {clientLogos.map((logo) => (
            <span key={logo}>{logo}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
