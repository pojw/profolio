import Image from "next/image";

export default function ProjectVisual({ project, detailed = false }) {
  const { preview } = project;

  if (preview.image) {
    return (
      <div className="project-visual visual-with-image">
        <Image
          src={preview.image.src}
          alt={detailed ? preview.image.alt : ""}
          width={preview.image.width}
          height={preview.image.height}
          sizes={detailed ? "(max-width: 980px) 100vw, 930px" : "(max-width: 680px) 100vw, 360px"}
        />
      </div>
    );
  }

  return (
    <div className="project-visual" aria-hidden={!detailed}>
      <div className="visual-window">
        <div className="visual-toolbar">{project.name}</div>
        <div className="visual-content">
          <p>{preview.heading}</p>
          <ol className="visual-steps">
            {preview.steps.map((step, index) => (
              <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
