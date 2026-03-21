import ProjectCard from '../../../components/cards/ProjectCard'
import MarqueeText from '../../../components/ui/MarqueeText'
import SectionTitle from '../../../components/ui/SectionTitle'
import { projects } from '../../../content/siteContent'

function PortfolioSection() {
  return (
    <section className="section section--portfolio" id="work" data-nav-tone="light" data-section-nav>
      <MarqueeText text="SELECTED WORK" />
      <div className="section__inner">
        <SectionTitle
          eyebrow="Portfolio"
          title="Visual worlds built to be remembered."
          description="A mix of launch pages, design systems, and campaign-led experiences."
          invert
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioSection
