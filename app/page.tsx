const projects = [
  {
    name: 'CutCare',
    label: 'Healthcare concept',
    description:
      'A care-focused project placeholder for helping people understand appointments, recovery steps, or grooming and wellness services with less friction.',
    skills: ['Product thinking', 'UI design', 'User research'],
    impact:
      'Designed to make care information easier to scan and act on for everyday users.',
    accent: 'cutcare',
  },
  {
    name: 'Debate Learning',
    label: 'Learning tool',
    description:
      'A learning project placeholder built around helping students practice arguments, organize evidence, and improve speaking confidence.',
    skills: ['Education design', 'Content systems', 'Practice flows'],
    impact:
      'Created a clearer path from research notes to confident debate preparation.',
    accent: 'debate',
  },
  {
    name: 'Stitch',
    label: 'Creative app',
    description:
      'A project placeholder for stitching ideas, visuals, or tasks together into one simple workspace that feels organized from the start.',
    skills: ['Frontend design', 'Interaction design', 'Prototyping'],
    impact:
      'Explored how small tools can connect scattered work into a useful whole.',
    accent: 'stitch',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#171717]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-4 border-b border-[#d9d1c4] pb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#755e46]">
            Portfolio
          </p>
          <a
            className="rounded-full border border-[#171717] px-4 py-2 text-sm font-semibold transition hover:bg-[#171717] hover:text-white"
            href="mailto:jaylin@example.com"
          >
            Contact
          </a>
        </header>

        <div className="grid flex-1 items-start gap-10 py-10 lg:grid-cols-[0.95fr_1.35fr] lg:py-14">
          <div className="lg:sticky lg:top-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#b54e31]">
              Jaylin Hernandez
            </p>
            <h1 className="max-w-[11ch] text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              Jaylin Hernandez Portfolio
            </h1>
            <div className="my-7 h-px w-full bg-[#171717]" />
            <p className="max-w-xl text-lg leading-8 text-[#4b443d]">
              A one-page collection of projects, experiments, and product ideas.
              Each card highlights the project, what it was built to do, the
              skills gained, and the result it aimed for.
            </p>
          </div>

          <div className="grid gap-5">
            {projects.map((project) => (
              <article
                className="project-card grid overflow-hidden border border-[#d9d1c4] bg-white shadow-[0_18px_45px_rgba(38,31,24,0.08)] sm:grid-cols-[220px_1fr]"
                key={project.name}
              >
                <div className={`project-visual ${project.accent}`}>
                  <span>{project.name}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#755e46]">
                    {project.label}
                  </p>
                  <h2 className="text-2xl font-black">{project.name}</h2>
                  <p className="mt-3 leading-7 text-[#4b443d]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span
                        className="rounded-full bg-[#eee8df] px-3 py-1 text-sm font-semibold text-[#332c26]"
                        key={skill}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 border-t border-[#eee8df] pt-4 text-sm font-semibold leading-6 text-[#2f6f61]">
                    Impact: {project.impact}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
