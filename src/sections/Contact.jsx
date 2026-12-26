import { useState } from "react";

const EMAIL = "fathimahasnaparamal@gmail.com";
const GITHUB_URL = "https://github.com/Fathimahasna123";
const LINKEDIN_URL = "https://www.linkedin.com/in/fathima-hasna-337111362/";
const WEB3FORMS_KEY = "3e431714-97ac-4481-9a18-84e708444f2c";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  function handleCopy() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(EMAIL)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {});
    }
  }

async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Portfolio Inquiry from " + name,
          from_name: name,
          email: senderEmail,
          message: message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("sent");
        setName("");
        setSenderEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }
  return (
    <section id="contact" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Contact
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
          Let&apos;s build something practical.
        </h2>

        <p className="mx-auto mt-5 max-w-4xl text-sm leading-relaxed text-text-muted sm:text-base">
          Open to Python Full-Stack, Django/FastAPI backend, and GenAI roles, internships, and collaborations.
        </p>

        {/* Email Pill + Copy */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={"mailto:" + EMAIL}
            className="inline-flex items-center gap-2.5 rounded-xl border border-accent/60 bg-surface px-5 py-3 text-sm font-medium text-white transition hover:border-accent hover:text-accent"
          >
            <span className="text-accent">✉️</span>
            <span>{EMAIL}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-surface px-4 py-3 text-sm font-medium text-white/90 transition hover:border-accent/60 hover:text-accent"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>

        {/* Social Icon Links */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-white transition hover:border-accent/60 hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-white transition hover:border-accent/60 hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.48 9.25 8.48 8.62C8.47 7.97 8 7.48 7.24 7.48C6.48 7.48 6 7.97 6 8.62C6 9.25 6.47 9.76 7.21 9.76H7.23ZM17.88 17.34V13.59C17.88 11.58 16.81 10.65 15.38 10.65C14.23 10.65 13.71 11.28 13.42 11.73V10.67H11.2C11.23 11.27 11.2 17.34 11.2 17.34H13.42V13.62C13.42 13.42 13.43 13.22 13.49 13.08C13.65 12.68 14.01 12.27 14.62 12.27C15.41 12.27 15.73 12.87 15.73 13.75V17.34H17.88Z" />
            </svg>
          </a>
        </div>

        {/* Direct Mail Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/10 bg-surface p-6 text-left sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-white/80">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter / Client name"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-dark px-4 py-2.5 text-sm text-white placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white/80">
                Your Email
              </label>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-dark px-4 py-2.5 text-sm text-white placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-white/80">
              Message
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share job details, project scope, or a quick note..."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-bg-dark px-4 py-2.5 text-sm text-white placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-bg-dark transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" && (
              <span className="text-xs text-accent">
                Message sent! Thank you for reaching out.
              </span>
            )}
            {status === "error" && (
              <span className="text-xs text-red-400">
                Could not send right now. Please check your key or use email.
              </span>
            )}
          </div>
        </form>

        {/* Bottom Note */}
        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-text-muted sm:flex-row">
          <p>© 2026 Fathima Hasna</p>
          <p>Built with React, Tailwind CSS &amp; Vite</p>
        </div>
      </div>
    </section>
  );
}