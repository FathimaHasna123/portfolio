import { profile } from "../data/portfolioData";

export default function About() {
  const highlights = [
    { label: "Focus", value: "Python, FastAPI, Django & React" },
    { label: "AI Workflow", value: "Gen AI Assisted Prototyping" },
    { label: "Background", value: profile?.education || "BA Sociology" },
    { label: "Location", value: profile?.location || "Kerala, India" },
  ];

  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-12">

        <div className="animate-about-drop md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Turning ideas into clean, practical web apps.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-text-muted">
            {profile?.about ||
              "I am Fathima Hasna, having completed training in Python Full Stack Development with Gen AI alongside a BA in Sociology. I enjoy building structured backends with FastAPI and Django, responsive React interfaces, and practical AI-assisted workflows."}
          </p>

          <p className="mt-4 text-base leading-relaxed text-text-muted">
            My focus is on readable code, proper authentication, clean UI layouts,
            and steady real-world problem solving rather than unnecessary complexity.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="animate-about-card-float rounded-2xl border border-white/10 bg-surface p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/80">
              Quick Snapshot
            </h3>

            <dl className="mt-5 space-y-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-sm text-text-muted">{item.label}</dt>
                  <dd className="text-right text-sm font-medium text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}