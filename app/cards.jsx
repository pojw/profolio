import Link from "next/link";
import Image from "next/image";
import ProjectVisual from "./project-visual";

export default function Card({ details }) {
  return (
    <article className="project-entry">
      <Link className="project-card" href={`/projects/${details.slug}`}>
        {details.cover ? (
          <div className={`project-cover ${details.slug}`}>
            <Image src={details.cover} width={74} height={74} alt="" />
          </div>
        ) : <ProjectVisual project={details} />}
        <div className="project-copy">
          <p className="project-label">{details.label}</p>
          <h3>{details.name}</h3>
          {details.dates && <p className="entry-meta">{details.dates}</p>}
          <p className="project-description">{details.description}</p>
          <span className="project-cta">View project</span>
        </div>
      </Link>
    </article>
  );
}
