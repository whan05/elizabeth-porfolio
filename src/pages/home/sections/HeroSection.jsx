import { heroContent } from '../../../content/siteContent'
import Button from '../../../components/ui/Button'
import HeroVisual from '../../../components/ui/HeroVisual'

function HeroSection() {
  return (
    <section className="section section--hero" id="hero" data-nav-tone="light" data-section-nav>
      <div className="section__inner hero-layout">
        <div className="hero-copy reveal">
          <div className="hero-copy__meta">
            <p className="hero-copy__intro">{heroContent.intro}</p>
            <span className="hero-copy__stamp">Available for launches</span>
          </div>
          <h1>
            {heroContent.title.map((line, index) => (
              <span
                className={index === 1 ? 'hero-copy__line hero-copy__line--outlined' : 'hero-copy__line'}
                key={line}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-copy__description">{heroContent.description}</p>
          <div className="hero-copy__actions">
            <Button href={heroContent.primaryCta.href} variant="dark">
              {heroContent.primaryCta.label}
            </Button>
            <Button href={heroContent.secondaryCta.href} variant="outline-dark">
              {heroContent.secondaryCta.label}
            </Button>
          </div>
          <div className="hero-copy__footnote">
            <span>Identity-rich web experiences</span>
            <span>Design + front-end direction</span>
          </div>
        </div>
        <HeroVisual badge={heroContent.badge} stats={heroContent.statCards} />
      </div>
    </section>
  )
}

export default HeroSection
