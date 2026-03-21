function ProjectCard({ name, category, year, summary, accent, shape }) {
  return (
    <article className={`project-card project-card--${accent} reveal`}>
      <div className={`project-card__mockup project-card__mockup--${shape}`} aria-hidden="true">
        <span className="project-card__screen project-card__screen--primary" />
        <span className="project-card__screen project-card__screen--secondary" />
        <span className="project-card__sticker">{year}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{category}</span>
          <span>{year}</span>
        </div>
        <h3>{name}</h3>
        <p>{summary}</p>
      </div>
    </article>
  )
}

export default ProjectCard
