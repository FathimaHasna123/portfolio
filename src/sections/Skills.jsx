export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      subtitle: "Responsive interfaces & UI motion",
      items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Backend & APIs",
      subtitle: "Structured services & validation",
      items: ["Python", "FastAPI", "Django", "Pydantic", "REST APIs"],
    },
    {
      title: "Database & Auth",
      subtitle: "Data modeling & access control",
      items: ["SQLAlchemy", "PostgreSQL / SQL", "JWT Authentication", "CRUD Design"],
    },
    {
      title: "Gen AI & Workflow",
      subtitle: "Prototyping, version control & tooling",
      items: ["Git & GitHub", "VS Code", "Prompt Engineering", "AI-Assisted UI & Assets"],
    },
  ];

  return (
    <section
      id="skills"
      className="overflow-x-hidden border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tools and technologies I work with.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-text-muted">
            Practical stack focused on clean APIs, maintainable code, and
            responsive full-stack applications.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              style={{ animationDelay: `${index * 130}ms` }}
              className="animate-skill-card group"
            >
              <div
                style={{ animationDelay: `${index * 450}ms` }}
                className="animate-skill-sway rounded-2xl border border-white/10 bg-surface p-6 transition duration-300 hover:border-accent/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-accent/80 transition group-hover:scale-125 group-hover:bg-accent" />
                </div>

                <p className="mt-1 text-xs text-text-muted">{group.subtitle}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-bg-dark px-3.5 py-1.5 text-xs font-medium text-white/90 transition group-hover:border-accent/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}