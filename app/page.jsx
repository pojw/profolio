import projects from "./projects.json"
import Card from "./cards"
import "./styles.css"

export default function Home() {
  return (
    <main className="page-shell">
      <aside className="intro-panel">
        <div>
          <h1>Jaylin Hernandez</h1>
          <h2>Software Developer &  AI Engineer </h2>
        </div>

        <div className="quick-links" id="contact">
          <a href="mailto:jaylinhernandez25@gmail.com">Email</a>
          <a href="https://github.com/pojw" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jaylin-hernandez-852182338/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </aside>

      <section className="content-panel" aria-label="Portfolio content">
        <section className="section-block" id="about">
          <div className="section-heading">
            <h2>About</h2>
          </div>

          <div className="about-card">
            <p>
I’m a Computer Science and Artificial Intelligence student at Purdue University with interests in software engineering, machine learning, and full-stack development. I enjoy building practical projects that combine strong technical foundations with real-world impact, from AI-powered applications to tools designed for businesses and everyday users. I’m especially interested in intelligent systems, recommendation systems, and creating software that is both useful and intuitive.
            </p>
          </div>
        </section>

        <section className="section-block" id="projects">
          <div className="section-heading">
            <h2>Projects</h2>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <Card details={project} key={index} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
