const SKILL_GROUPS = [
  {
    title: "Frontend",
    subtitle: "Responsive interfaces & UI motion",
    accentBorder: true,
    items: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript (ES6+)", icon: "js" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend & APIs",
    subtitle: "Structured services & validation",
    accentBorder: false,
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "api" },
      { name: "Django", icon: "django" },
      { name: "Pydantic", icon: "shield" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    title: "Database & Auth",
    subtitle: "Data modeling & access control",
    accentBorder: false,
    items: [
      { name: "SQLAlchemy", icon: "db" },
      { name: "PostgreSQL / SQL", icon: "db" },
      { name: "JWT Authentication", icon: "key" },
      { name: "CRUD Design", icon: "layers" },
    ],
  },
  {
    title: "Gen AI & Workflow",
    subtitle: "Prototyping, version control & tooling",
    accentBorder: false,
    items: [
      { name: "Git & GitHub", icon: "git" },
      { name: "VS Code", icon: "code" },
      { name: "Prompt Engineering", icon: "spark" },
      { name: "AI-Assisted UI & Assets", icon: "spark" },
    ],
  },
];

function SkillLogo({ type }) {
  const cls = "h-4 w-4 shrink-0 text-accent";

  switch (type) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "js":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M11 10v5.5a2 2 0 0 1-3.2 1.6" strokeLinecap="round" />
          <path d="M16.5 11.2a1.8 1.8 0 0 0-2.8.8c0 1.4 2.8 1.3 2.8 3.2a1.9 1.9 0 0 1-3.3 1.2" strokeLinecap="round" />
        </svg>
      );
    case "html":
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M4 4h16l-1.5 14L12 20l-6.5-2L4 4Z" />
          <path d="M8.5 9h7M9 13h6l-.5 3.5-2.5.7-2.5-.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M6.5 11.5c1-3 2.8-4.5 5.5-4.5 3.5 0 3.8 2.7 6 3 1.5.2 2.7-.4 3.5-1.5-1 3-2.8 4.5-5.5 4.5-3.5 0-3.8-2.7-6-3-1.5-.2-2.7.4-3.5 1.5ZM2.5 17c1-3 2.8-4.5 5.5-4.5 3.5 0 3.8 2.7 6 3 1.5.2 2.7-.4 3.5-1.5-1 3-2.8 4.5-5.5 4.5-3.5 0-3.8-2.7-6-3-1.5-.2-2.7.4-3.5 1.5Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M8 7a4 4 0 0 1 4-4h2a3 3 0 0 1 3 3v3H9a3 3 0 0 0-3 3v2" strokeLinecap="round" />
          <path d="M16 17a4 4 0 0 1-4 4h-2a3 3 0 0 1-3-3v-3h8a3 3 0 0 0 3-3v-2" strokeLinecap="round" />
          <circle cx="10.5" cy="6" r="0.9" fill="currentColor" />
          <circle cx="13.5" cy="18" r="0.9" fill="currentColor" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 16.5V7.5M12 16.5V11M16 16.5v-5.5M8 13.5h4" strokeLinecap="round" />
        </svg>
      );
    case "db":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </svg>
      );
    case "key":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <circle cx="8.5" cy="14.5" r="4" />
          <path d="M11.5 11.5 20 3m-3 3 2.5 2.5M14.5 8.5 17 11" strokeLinecap="round" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" strokeLinejoin="round" />
          <path d="m3.5 13 8.5 4.5L20.5 13M3.5 17 12 21.5 20.5 17" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M12 3.5 19 6.5v5.5c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6.5l7-3Z" strokeLinejoin="round" />
          <path d="m9.2 12.2 1.9 1.9 3.8-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" />
          <circle cx="17" cy="10" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <path d="M7 8.7v7.1M8.8 7.8l6.3 1.5M9 17.5c4.5 0 8-2.2 8-5.3" strokeLinecap="round" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="m8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4M13.5 5.5l-3 13" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3Z" strokeLinejoin="round" />
        </svg>
      );
    case "api":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M7 8h10M7 12h7M7 16h10" strokeLinecap="round" />
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
        </svg>
      );
  }
}

export default function Skills() {
 return (
    <section id="skills" className="border-t border-white/10 py-20 sm:py-28">
      <style>{`
        @keyframes skillFloatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes skillFloatPill {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .skill-float-card {
          animation: skillFloatCard 4.6s ease-in-out infinite;
        }
        .skill-float-pill {
          animation: skillFloatPill 3.2s ease-in-out infinite;
        }
        .skill-float-card:hover,
        .skill-float-pill:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Skills
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Tools and technologies I work with.
        </h2>

        <p className="mt-3 max-w-3xl text-sm text-text-muted sm:text-base">
          Practical stack focused on clean APIs, maintainable code, and responsive full-stack applications.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <div
              key={group.title}
              style={{ animationDelay: `${groupIdx * 0.45}s` }}
              className={`skill-float-card rounded-2xl border bg-surface p-6 sm:p-7 ${
                group.accentBorder ? "border-accent/60" : "border-white/10"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{group.title}</h3>
                  <p className="mt-1 text-sm text-text-muted">{group.subtitle}</p>
                </div>
                {group.accentBorder && (
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-white" />
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.items.map((item, itemIdx) => (
                  <span
                    key={item.name}
                    style={{
                      animationDelay: `${groupIdx * 0.25 + itemIdx * 0.22}s`,
                    }}
                    className="skill-float-pill inline-flex items-center gap-2 rounded-lg border border-white/10 bg-bg-dark/70 px-3.5 py-2 text-sm font-medium text-white/90 transition hover:border-accent/60 hover:text-white"
                  >
                    <SkillLogo type={item.icon} />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}