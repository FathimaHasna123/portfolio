import { HiArrowUpRight } from "react-icons/hi2";
import { profile } from "../data/portfolioData";
import profileImg from "../assets/photo1.png";

export default function Hero() {
  return (
    <section id="hero" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-12">
        {/* Left Content */}
        <div className="md:col-span-7">
          <p className="anim-left-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs font-medium text-text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {profile?.course || "Python Full Stack Development with Gen AI"}
          </p>

          <h1 className="anim-left-2 mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            I&apos;m <span className="text-accent">{profile?.name || "Fathima Hasna"}</span>
          </h1>

          <p className="anim-left-3 mt-3 text-xl font-semibold text-white/90 sm:text-2xl">
            {profile?.role || "Python Full Stack Developer (Gen AI)"}
          </p>

          <p className="anim-left-4 mt-4 max-w-xl text-base leading-relaxed text-text-muted">
            {profile?.tagline ||
              "Building practical web apps, APIs, and clean UIs."}
            {profile?.education ? ` Education: ${profile.education}.` : ""}
          </p>

          {/* CTA Buttons */}
          <div className="anim-buttons mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
            >
              View Projects
              <HiArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={profile?.resumeUrl || "#contact"}
              download
              className="inline-flex items-center rounded-full border border-white/15 bg-surface px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Right Visual Card */}
        <div className="md:col-span-5">
          <div className="animate-photo-float relative mx-auto flex max-w-md items-center justify-center p-4">
            <div
              aria-hidden="true"
              className="animate-orbit-spin pointer-events-none absolute h-[92%] w-[92%] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,106,61,0.45)_80deg,transparent_185deg,rgba(255,106,61,0.18)_275deg,transparent_360deg)] blur-xl"
            />

            <div className="relative z-10 w-full overflow-hidden rounded-3xl bg-bg-dark/90 ring-1 ring-accent/25">
              <img
                src={profileImg}
                alt={profile?.name || "Fathima Hasna"}
                className="aspect-square w-full object-cover object-center [mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,#000_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,#000_58%,transparent_100%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}