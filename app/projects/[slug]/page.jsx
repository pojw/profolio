import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactLinks } from "../../header";
import caseStudies from "../../project-case-studies.json";
import ProjectVisual from "../../project-visual";
import Skills from "../../skills";
import projects from "../../projects.json";

const sections = [
  ["process", "Process"],
  ["description", "Description"],
  ["problem", "Problem Statement"],
  ["full-results", "Full Results"],
  ["technical-skills", "Technical Skills"],
];

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) notFound();

  return {
    title: project.name,
    description: project.description,
  };
}

function ProjectResults({ project, caseStudy }) {
  const { audio, images, results } = caseStudy;

  return (
    <section className="case-section" id="full-results" aria-labelledby="results-title">
      <h2 id="results-title">Full Results</h2>
      <p>{results}</p>

      {audio && (
        <div className="case-result">
          <h3>{audio.title}</h3>
          <dl className="case-facts">
            {Object.entries(audio.facts).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {images && (
        <div className="case-gallery">
          {images.map(({ src, width, height, title, caption }) => (
            <figure className="case-result" key={src}>
              <a href={src} aria-label={`Open full-size ${title} screenshot`}>
                <Image
                  src={src}
                  width={width}
                  height={height}
                  alt={`CutCare ${title.toLowerCase()} screen`}
                  sizes="(max-width: 540px) 40vw, (max-width: 760px) 28vw, 210px"
                />
              </a>
              <figcaption>
                <h3>{title}</h3>
                <p>{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {!audio && !images && caseStudy.showResultsPreview !== false && (
        <figure className="detail-preview case-illustration">
          <ProjectVisual project={project} detailed />
          <figcaption>Illustrated overview. {project.preview.caption}</figcaption>
        </figure>
      )}
    </section>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  const caseStudy = caseStudies[slug];

  if (!project || !caseStudy) notFound();

  const section = project.professional
    ? { href: "/#experience", label: "Professional Experience" }
    : { href: "/#projects", label: "Personal Projects" };

  return (
    <div className="folio project-page">
      <div className="detail-shell">
      <nav className="detail-nav" aria-label="Portfolio">
        <Link className="detail-home" href="/">Back to Home</Link>
      </nav>

      <main>
        <header className="detail-intro">
          <h1 className="case-title">
            {caseStudy.logo && <Image src={caseStudy.logo} alt="" width={112} height={112} />}
            {project.name}
          </h1>
          {project.dates && <p className="entry-meta">{project.dates}</p>}
          <p className="detail-summary">{caseStudy.overview}</p>
        </header>

        <nav className="case-nav" aria-label="On this project page">
          {sections.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>

        {caseStudy.audio && (
            <div className="case-demo">
              <h3>{caseStudy.audio.title}</h3>
              <p>{caseStudy.audio.description}</p>
              <audio controls preload="none" src={caseStudy.audio.src} aria-label={caseStudy.audio.title}>
                <a href={caseStudy.audio.src}>Download demo audio</a>
              </audio>
            </div>
          )}

        <section className="case-section" id="process" aria-labelledby="process-title">
          <h2 id="process-title">Process</h2>
          <ol className="case-process" role="list">
            {caseStudy.process.map(([title, detail], index) => (
              <li key={title}>
                <span className="case-step-number">{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section" id="description" aria-labelledby="description-title">
          <h2 id="description-title">Description</h2>
          <p>{caseStudy.description}</p>
        </section>

        <section className="case-section" id="problem" aria-labelledby="problem-title">
          <h2 id="problem-title">Problem Statement</h2>
          <p>{caseStudy.problem}</p>
        </section>

        <ProjectResults project={project} caseStudy={caseStudy} />

        <section className="case-section" id="technical-skills" aria-labelledby="technical-title">
          <h2 id="technical-title">Technical Skills</h2>
          <p>{caseStudy.technical}</p>
          <Skills items={[...project.skills, ...(caseStudy.technologies ?? [])]} />
        </section>
      </main>

      <footer className="detail-footer">
        <Link href={section.href}>Back to {section.label}</Link>
        <ContactLinks />
      </footer>
      </div>
    </div>
  );
}
