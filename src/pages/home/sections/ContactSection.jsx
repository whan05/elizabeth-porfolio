import ContactForm from '../../../components/forms/ContactForm'
import DecorativeBadge from '../../../components/ui/DecorativeBadge'
import { socialLinks } from '../../../content/siteContent'

function ContactSection() {
  return (
    <footer className="section section--contact" id="contact" data-nav-tone="light" data-section-nav>
      <div className="section__inner contact-layout">
        <div className="contact-copy reveal">
          <p className="contact-copy__eyebrow">Contact</p>
          <h2>Let&apos;s build a portfolio that moves like a headline.</h2>
          <p className="contact-copy__description">
            Open for launches, redesigns, and graphic-heavy one-page experiences.
          </p>
          <div className="contact-copy__card">
            <DecorativeBadge>Open for bookings</DecorativeBadge>
            <a href="mailto:corraleselizabeth854@gmail.com">corraleselizabeth854@gmail.com</a>
            <p>Fast-moving projects, collaborative teams, and ambitious founders welcome.</p>
          </div>
          <div className="contact-copy__links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {/* <div className="contact-form-wrap reveal">
          <ContactForm />
        </div> */}
      </div>
    </footer>
  )
}

export default ContactSection
