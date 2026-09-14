


export default function Card({ details }) {
  return (
    <a className="project-card" href={details.link} target="_blank" rel="noreferrer">
      <div className="project-main">
        <div className="project-topline">
          <h3>{details.name}</h3>
          <span className="project-cta">
            View details
            <span className="project-cta-icon" aria-hidden="true">
              ↗
            </span>
          </span>
        </div>
        <p className="project-label">{details.label}</p>
        <p>{details.description}</p>
        <p className="project-impact">{details.impact}</p>
      </div>

      <div className="skills" aria-label={`${details.name} skills`}>
        {details.skills.map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}
      </div>
    </a>
  )
}
