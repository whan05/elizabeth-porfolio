import Button from '../ui/Button'

function ContactForm() {
  return (
    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
      <label>
        Name
        <input type="text" name="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="hello@brand.com" />
      </label>
      <label>
        Project scope
        <textarea
          name="project"
          rows="5"
          placeholder="Tell me about the launch, timeline, and energy you want the site to carry."
        />
      </label>
      <Button type="submit" variant="primary">
        Send Inquiry
      </Button>
    </form>
  )
}

export default ContactForm
