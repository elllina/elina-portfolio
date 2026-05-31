"use client";

const pillars = [
  {
    step: "01",
    title: "Vision",
    headline: "Where we're going",
    description:
      "Define a north star that teams can rally around — not a feature list, but a clear picture of the future we're building for users.",
    signals: ["Problem framing", "Strategic narrative", "Stakeholder alignment"],
  },
  {
    step: "02",
    title: "Goals",
    headline: "What success looks like",
    description:
      "Translate vision into measurable outcomes. OKRs and leading indicators that connect daily work to business impact.",
    signals: ["OKR design", "Outcome metrics", "Prioritization frameworks"],
  },
  {
    step: "03",
    title: "Audience",
    headline: "Who we're building for",
    description:
      "Deep discovery with real users — jobs-to-be-done, segments, and pain points that keep the roadmap honest.",
    signals: ["User research", "Personas & JTBD", "Segment strategy"],
  },
  {
    step: "04",
    title: "Features",
    headline: "What ships — and what doesn't",
    description:
      "Scope ruthlessly. Every feature earns its place by serving vision, goals, and the people who need it most.",
    signals: ["Roadmap trade-offs", "MVP scoping", "Build vs. buy"],
  },
];

export default function Strategy() {
  return (
    <section id="strategy" className="py-24 md:py-32 relative">
      <div className="page-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16 md:mb-20">
          <div className="section-reveal">
            <p className="eyebrow mb-4">Product direction</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[0.95] tracking-tight text-ink">
              Strategy before
              <span className="block text-accent">the sprint.</span>
            </h2>
          </div>
          <p className="section-reveal text-lg leading-relaxed text-ink-muted max-w-md lg:ml-auto">
            Great products start with clarity — vision, goals, audience, and features
            in that order. I lead teams through this stack so every ship moves the
            needle, not just the roadmap.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((p, i) => (
            <article
              key={p.step}
              className="section-reveal neu-raised p-8 md:p-10"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <span className="font-mono text-xs text-ink-soft">{p.step}</span>
                <span className="neu-pill px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-accent">
                  {p.title}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-ink mb-3">
                {p.headline}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted mb-6">
                {p.description}
              </p>
              <ul className="flex flex-wrap gap-2">
                {p.signals.map((s) => (
                  <li key={s}>
                    <span className="tag">{s}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="section-reveal mt-10 neu-raised p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="eyebrow mb-2">Alignment check</p>
            <p className="font-display text-xl md:text-2xl font-bold text-ink max-w-xl leading-snug">
              Before we build, I ask: Does this serve the vision, hit a goal, and
              solve a real user problem?
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            {["Vision ✓", "Goals ✓", "Audience ✓", "Features ✓"].map((label, i) => (
              <span
                key={label}
                className={`neu-pill px-4 py-2 font-mono text-xs font-medium ${
                  i === 3 ? "text-accent" : "text-ink-muted"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
