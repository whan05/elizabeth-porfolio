import { sectionNavItems } from '../content/siteContent'
import useActiveSection from '../hooks/useActiveSection'

function SectionDots() {
  const { activeId, tone } = useActiveSection()

  const handleClick = (id) => {
    const target = document.getElementById(id)

    if (!target) {
      return
    }

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <nav className={`section-dots section-dots--${tone}`} aria-label="Screen sections">
      {sectionNavItems.map((item) => {
        const isActive = item.id === activeId

        return (
          <button
            key={item.id}
            type="button"
            className={`section-dots__dot ${isActive ? 'is-active' : ''}`.trim()}
            aria-label={`Go to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => handleClick(item.id)}
          />
        )
      })}
    </nav>
  )
}

export default SectionDots
