import ContactForm from "./contact-form";
import PortfolioTabs from "./portfolio-tabs";
import { ContactLinks } from "./header";
import cases from "./project-case-studies.json";
import Link from "next/link";
import Skills from "./skills";
import certificates from "./certificates.json";
import experience from "./experience.json";
import projects from "./projects.json";

function ProjectList() {
  return projects.filter(project => !project.professional).map(project => {
    const study = cases[project.slug];
    return (
      <article key={project.slug} className="work-entry">
        <h3>{project.name}</h3>
        <p>{study.overview}</p>
        <Skills items={project.skills} />
        {study.audio && (
          <figure className="episode">
            <figcaption>Listen to a debate generated from course material</figcaption>
            <audio controls preload="none" aria-label="DebateLearning demo episode" src={study.audio.src} />
          </figure>
        )}
        <Link className="study-link" href={`/projects/${project.slug}`} aria-label={`Read the project story for ${project.name}`}>
          Read the project story
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M14 3h7v7m0-7L10 14m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
          </svg>
        </Link>
      </article>
    );
  });
}

function ExperienceTimeline() {
  return (
    <ol className="timeline">
      {experience.map((entry) => (
        <li className="timeline-entry" key={entry.id}>
          <div className="timeline-copy">
            <p className="entry-meta">{entry.dates}</p>
            <h3>{entry.role}</h3>
            <p className="entry-organization">{entry.organization}</p>
            {entry.summary && <p className="entry-summary">{entry.summary}</p>}
            {entry.highlights?.length > 0 && (
              <ul className="experience-highlights">
                {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            <Skills items={entry.skills} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function CertificateList() {
  return (
    <ul className="certificate-list">
      {certificates.map((certificate) => (
        <li key={certificate.id} className="certificate-card">
          <p className="entry-meta">{certificate.issuer}</p>
          <h3>{certificate.name}</h3>
          {certificate.status && <p className="certificate-count">{certificate.status}</p>}
          {certificate.courseCount && <p className="certificate-count">
            {certificate.courseCount} {certificate.courseCount === 1 ? "course" : "courses"} completed
            {certificate.dates && ` · ${certificate.dates}`}
          </p>}
          {certificate.workload && <p className="certificate-workload"><strong>Estimated time</strong><br />{certificate.workload}</p>}
          {certificate.learned && <h4>What I learned</h4>}
          {certificate.learned && <p className="entry-summary">{certificate.learned}</p>}
          <Skills items={certificate.skills} />
          {certificate.credentialUrl ? (
            <a className="text-link" href={certificate.credentialUrl}>View credential</a>
          ) : certificate.programUrl && (
            <a className="text-link" href={certificate.programUrl}>View program</a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="folio">
      <a className="skip-link" href="#work">Skip to portfolio</a>
      <main className="folio-column">
        <header className="intro" id="about">
          <ContactLinks showEmail={false} />
          <h1>Jaylin Hernandez<span>.</span></h1>
          <p className="bio">I’m studying artificial intelligence at Purdue University, with minors in mathematics and management. I’m also pursuing a certificate in entrepreneurship and innovation. Cutting hair at Purdue inspired CutCare, and studying from slide decks inspired Debate Learning.</p>
        </header>
        <div id="work" className="folio-section" tabIndex={-1}>
          <PortfolioTabs>
            {{
              projects: <ProjectList />,
              experience: <ExperienceTimeline />,
              certificates: <CertificateList />,
            }}
          </PortfolioTabs>
        </div>
        <section id="skills" className="folio-section skill-overview" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills &amp; Tools</h2>
          <h3>Web &amp; mobile development</h3>
          <Skills items={["React", "Next.js", "FastAPI", "REST APIs", "iOS development"]} />
          <h3>AI &amp; machine learning</h3>
          <Skills items={["TensorFlow", "RAG", "Self-hosted LLMs", "F5-TTS"]} />
          <h3>Databases &amp; retrieval</h3>
          <Skills items={["PostgreSQL", "pgvector", "Vector embeddings", "Semantic ranking"]} />
        </section>
        <footer id="contact" className="folio-section">
          <h2>Get in touch</h2>
          <ContactForm />
        </footer>
      </main>
    </div>
  );
}
