export default function Education() {
  const educationList = [
    {
      title: "Bachelor of Arts (BA) in Sociology",
      institution: "University / College",
      period: "2016 – 2019",
      details:
        "Built strong foundations in human behavior, research, communication, and structured problem analysis.",
    },
    {
      title: "Python Full Stack Development",
      institution: "Rootsys, Kottakkal",
      period: "2024 – 2025",
      details:
        "Core full-stack web development training focused on Python, Django, database fundamentals, and building practical web applications.",
    },
    {
      title: "Python Django with Gen AI – Full-Stack Development",
      institution: "HACA Academy",
      period: "2026-2027",
      details:
        "Intensive hands-on program covering Python, MySQL, React (Hooks, Context API, Redux), Django & DRF, Generative AI (LangChain, LangGraph, RAG, ChromaDB, Streamlit), full-stack integration, and 9 real-world projects.",
    },
  ];

  const experienceList = [
    {
      role: "Python Full Stack Developer Intern",
      company: "Rootsys International",
      period: "2025 –  2025",
      details:
        "Worked on web application workflows, REST API concepts, architecture fundamentals, and collaborative coding practices.",
    },
  ];

  return (
    <section id="education" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Education & Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic background and practical training.
          </h2>
         
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-5 lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Education
            </h3>

            {educationList.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-surface p-6 transition duration-300 hover:border-accent/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-accent">
                      {item.institution}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-bg-dark px-3 py-1 text-xs font-medium text-white/85">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {item.details}
                </p>
              </div>
            ))}
          </div>

          {/* Experience Column */}
          <div className="space-y-5 lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Work Experience
            </h3>

            {experienceList.map((exp) => (
              <div
                key={exp.role}
                className="rounded-2xl border border-white/10 bg-surface p-6 transition duration-300 hover:border-accent/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {exp.role}
                    </h4>
                    <p className="mt-0.5 text-sm text-accent">{exp.company}</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-bg-dark px-3 py-1 text-xs font-medium text-white/85">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {exp.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}