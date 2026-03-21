function SectionTitle({ eyebrow, title, description, invert = false }) {
  return (
    <div className={`section-title ${invert ? 'section-title--invert' : ''} reveal`.trim()}>
      <p className="section-title__eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-title__description">{description}</p> : null}
    </div>
  )
}

export default SectionTitle
