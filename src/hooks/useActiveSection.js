import { useEffect, useState } from 'react'
import { sectionNavItems } from '../content/siteContent'

function useActiveSection() {
  const [activeSection, setActiveSection] = useState({
    id: sectionNavItems[0].id,
    tone: 'light',
  })

  useEffect(() => {
    const sections = sectionNavItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) {
      return undefined
    }

    const updateSection = () => {
      const viewportCenter = window.innerHeight * 0.5

      const rankedSections = sections
        .map((section) => {
          const rect = section.getBoundingClientRect()
          const sectionCenter = rect.top + rect.height / 2
          const visibleTop = Math.max(rect.top, 0)
          const visibleBottom = Math.min(rect.bottom, window.innerHeight)
          const visibleHeight = Math.max(0, visibleBottom - visibleTop)

          return {
            section,
            distance: Math.abs(sectionCenter - viewportCenter),
            visibleHeight,
          }
        })
        .filter((item) => item.visibleHeight > 0)
        .sort((a, b) => {
          if (b.visibleHeight !== a.visibleHeight) {
            return b.visibleHeight - a.visibleHeight
          }

          return a.distance - b.distance
        })

      const current = rankedSections[0]?.section ?? sections[0]

      setActiveSection({
        id: current.id,
        tone: current.dataset.navTone || 'dark',
      })
    }

    updateSection()

    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)

    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [])

  return {
    ...activeSection,
    activeId: activeSection.id,
  }
}

export default useActiveSection
