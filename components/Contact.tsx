"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="page-container">
        <div className="section-reveal neu-raised p-10 md:p-16 text-center">
          <p className="eyebrow mb-4">Get in touch</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-ink leading-[0.95] mb-6">
            Let&apos;s align on
            <span className="block text-accent">what to build next.</span>
          </h2>
          <p className="text-lg text-ink-muted max-w-lg mx-auto mb-10 leading-relaxed">
            Open to senior PM roles, fractional product leadership, and
            conversations about product direction. I reply fast.
          </p>

          <a href="mailto:ellesargsyan@gmail.com" className="btn-primary text-base px-10 py-4 mb-8">
            ellesargsyan@gmail.com
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M4 14L14 4M14 4H7M14 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "LinkedIn", href: "https://linkedin.com" },
              { label: "Resume", href: "/cv.pdf" },
              { label: "GitHub", href: "#" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-mono text-xs text-ink-muted hover:text-accent transition-colors uppercase tracking-wider"
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
