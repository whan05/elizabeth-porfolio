import Button from '../ui/Button'

function PricingCard({ title, price, accent, features, featured = false }) {
  return (
    <article className={`pricing-card pricing-card--${accent} ${featured ? 'is-featured' : ''}`.trim()}>
      <p className="pricing-card__eyebrow">Package</p>
      <h3>{title}</h3>
      <p className="pricing-card__price">{price}</p>
      <ul>
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <Button href="#contact" variant={featured ? 'primary' : 'ghost'}>
        Start Project
      </Button>
    </article>
  )
}

export default PricingCard
