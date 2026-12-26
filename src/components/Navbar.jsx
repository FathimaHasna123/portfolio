import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { profile } from "../data/portfolioData";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg-dark/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-extrabold text-white">
  <span
    aria-hidden="true"
    className="absolute inset-0 rounded-lg border-2 border-white/60 border-t-white animate-[spin_4s_linear_infinite]"
  />
  <span className="relative">FH</span>
</span>
          {profile.name}
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-muted transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl || "#contact"}
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-text-muted hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-text-muted hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl || "#contact"}
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}