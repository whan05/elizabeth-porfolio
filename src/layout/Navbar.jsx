import { navItems } from '../content/siteContent'
import useActiveSection from '../hooks/useActiveSection'
import Button from '../components/ui/Button'

function Navbar() {
  const { tone } = useActiveSection()

  return (
    <header className={`navbar navbar--${tone}`}>
      <a className="navbar__brand" href="#hero" aria-label="Go to top">
        EL / Studio
      </a>
      <nav className="navbar__nav" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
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
