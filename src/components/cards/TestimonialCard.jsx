function TestimonialCard({ quote, author, role }) {
  return (
    <article className="testimonial-card reveal">
      <p className="testimonial-card__quote">&ldquo;{quote}&rdquo;</p>
      <div className="testimonial-card__author">
        <strong>{author}</strong>
        <span>{role}</span>
      </div>
    </article>
  )
}

export default TestimonialCard
