import DecorativeBadge from '../../../components/ui/DecorativeBadge'
import SectionTitle from '../../../components/ui/SectionTitle'
import { aboutFacts, capabilities } from '../../../content/siteContent'

function AboutSection() {
  return (
    <section className="section section--about" id="about" data-nav-tone="dark" data-section-nav>
      <div className="section__inner">
        <SectionTitle
          eyebrow="About"
          title="Editorial structure with a studio pulse."
          description="I shape web experiences that balance clarity, character, and just enough visual rebellion."
        />
        <div className="about-grid">
          <div className="about-grid__story reveal">
            <p>
              My work sits between brand design and front-end execution. The goal is
              always the same: build something distinctive, useful, and visually
              alive from the first scroll to the final call to action.
            </p>
            <DecorativeBadge>Creative systems</DecorativeBadge>
          </div>
          <div className="about-grid__details reveal">
            <div className="about-grid__facts">
              {aboutFacts.map(([label, value]) => (
                <div className="about-grid__fact" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className="about-grid__capabilities">
              {capabilities.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
