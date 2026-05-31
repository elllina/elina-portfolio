"use client";

const timeline = [
  {
    year: "2024–Now",
    role: "Senior Product Manager",
    company: "Current Company",
    note: "AI product strategy & roadmap",
  },
  {
    year: "2022–2024",
    role: "Product Manager",
    company: "SaaS Platform",
    note: "Enterprise tier 0→$2M ARR",
  },
  {
    year: "2020–2022",
    role: "PM / Software Engineer",
    company: "FinTech Startup",
    note: "Eng → PM, onboarding rebuild",
  },
  {
    year: "2017–2020",
    role: "Software Engineer",
    company: "Agency",
    note: "Full-stack, React/Node",
  },
];

export default function About() {
  return (
    <section id="journey" className="py-24 md:py-32 relative">
      <div className="page-container">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="section-reveal">
            <p className="eyebrow mb-4">Background</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-8">
              PM who connects
              <span className="block text-accent">vision to execution.</span>
            </h2>
            <div className="space-y-4 text-ink-muted leading-relaxed">
              <p>
                I started as an engineer — so I speak both languages. I write specs
                teams trust, push back on scope with data, and keep design in the
                room from day one.
              </p>
              <p>
                My edge is strategic clarity: framing the problem, aligning
                stakeholders on where we&apos;re going, and making sure every
                feature serves real users and real goals.
              </p>
              <p>
                AI-native in workflow — Claude, Cursor, and custom tooling as core
                leverage, not novelty.
              </p>
            </div>

            <blockquote className="mt-10 neu-raised p-6 rounded-2xl">
              <p className="font-display text-lg md:text-xl font-bold text-ink leading-snug">
                &ldquo;The best PMs don&apos;t prioritize features — they eliminate
                the wrong ones.&rdquo;
              </p>
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "Resume", href: "/cv.pdf" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "GitHub", href: "#" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="btn-ghost text-xs py-2.5 px-5" target="_blank" rel="noopener noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="section-reveal">
            <p className="eyebrow mb-8">Career path</p>
            <div className="neu-raised p-8 rounded-2xl">
              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative pl-6 border-l-2 border-accent/30">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-accent" />
                    <p className="font-mono text-xs text-accent mb-1">{item.year}</p>
                    <p className="font-display font-bold text-sm text-ink">{item.role}</p>
                    <p className="text-sm text-ink-muted">{item.company}</p>
                    <p className="text-xs font-mono text-ink-soft mt-1">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 neu-raised p-6 rounded-2xl">
              <p className="eyebrow mb-4">AI-native workflow</p>
              <div className="flex flex-wrap gap-2">
                {["Claude", "Cursor", "ChatGPT", "Notion AI", "Linear"].map((tool) => (
                  <span key={tool} className="tag">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
