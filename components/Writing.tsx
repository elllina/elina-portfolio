"use client";

const articles = [
  {
    type: "Strategy",
    title: "Why your North Star might be pointing the wrong way",
    description:
      "Second-order thinking in product metrics — and how reframing goals changed our roadmap.",
    readTime: "6 min",
    tags: ["Vision", "Metrics", "Goals"],
  },
  {
    type: "Framework",
    title: "The PRD template engineers actually read",
    description:
      "A 1-pager distilled from 8 years across 3 companies — problem, audience, success criteria, scope.",
    readTime: "5 min",
    tags: ["Execution", "Specs", "Alignment"],
  },
  {
    type: "Teardown",
    title: "Notion onboarding: power vs. clarity",
    description:
      "Four drop-off points in the first-run experience and hypotheses for a simpler activation path.",
    readTime: "8 min",
    tags: ["Audience", "UX", "Research"],
  },
];

export default function Writing() {
  return (
    <section id="writing" className="py-24 md:py-32">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="section-reveal">
            <p className="eyebrow mb-3">Writing</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink">
              How I think
            </h2>
          </div>
          <a href="#" className="section-reveal btn-ghost text-xs py-2.5 px-5">
            All posts ↗
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {articles.map((a, i) => (
            <article
              key={a.title}
              className="section-reveal neu-raised overflow-hidden cursor-pointer group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="tag text-accent">{a.type}</span>
                  <span className="font-mono text-[10px] text-ink-soft">
                    {a.readTime}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted mb-5">
                  {a.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-5">
                <span className="text-sm font-display font-bold text-accent flex items-center gap-2">
                  Read
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform" aria-hidden>
                    <path d="M2 7H12M12 7L7 2M12 7L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
