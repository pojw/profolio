import Card from "./cards";

export default function ProjectGrid({ projects }) {
  return (
    <div className="project-grid">
      {projects.map((project) => <Card key={project.slug} details={project} />)}
    </div>
  );
}
