import { useEffect, useState } from 'react'
import { navItems } from '../content/siteContent'
import useActiveSection from '../hooks/useActiveSection'
import Button from '../components/ui/Button'

function Navbar() {
  const { tone } = useActiveSection()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1180) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const handleToggleMenu = () => {
    setIsMenuOpen((currentValue) => !currentValue)
  }

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={`navbar navbar--${tone} ${isMenuOpen ? 'navbar--menu-open' : ''}`.trim()}>
      <a className="navbar__brand" href="#hero" aria-label="Go to top" onClick={handleCloseMenu}>
        Elizabeth Corrales
      </a>
      <button
        className="navbar__toggle"
        type="button"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={handleToggleMenu}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className="navbar__nav" id="primary-navigation" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={handleCloseMenu}>
            {item.label}
          </a>
        ))}
      </nav>
      <Button href="#contact" variant="ghost" className="navbar__cta">
        Let&apos;s Talk
      </Button>
    </header>
  )
}

export default Navbar
