"use client";

const cases = [
  {
    id: "01",
    company: "FinTech Startup",
    role: "Lead PM",
    strategy: "Reduce time-to-value for new users",
    title: "Rebuilt onboarding — 3× activation",
    description:
      "Mapped the full journey against our vision of 'instant clarity.' Cut 6 steps, rewrote copy around jobs-to-be-done, and aligned eng + design on one measurable outcome: activation in week one.",
    metrics: [
      { label: "Activation", before: "18%", after: "54%" },
      { label: "Time to value", before: "11 min", after: "3.5 min" },
      { label: "Week-1 retention", before: "31%", after: "61%" },
    ],
    tags: ["Vision alignment", "User research", "Growth"],
    href: "/case-studies/zuluspun",
  },
  {
    id: "02",
    company: "SaaS Platform",
    role: "Senior PM",
    strategy: "Monetize underserved enterprise segment",
    title: "0 → $2M ARR enterprise tier in 4 months",
    description:
      "Identified power users on personal plans doing team workflows. Defined ICP, scoped MVP tier (SSO, audit logs, admin), and GTM with sales — every feature tied to enterprise buyer jobs.",
    metrics: [
      { label: "New ARR", before: "$0", after: "$2.1M" },
      { label: "Enterprise accounts", before: "0", after: "47" },
      { label: "Avg contract", before: "—", after: "$44K" },
    ],
    tags: ["Segment strategy", "Monetization", "B2B"],
  },
  {
    id: "03",
    company: "Consumer App",
    role: "PM",
    strategy: "Self-serve discovery over support dependency",
    title: "AI search cut support tickets 40%",
    description:
      "Users couldn't find what they needed — support was the workaround. Spec'd intent-aware search aligned to 'find anything in 2 taps,' partnered with ML, shipped in 8 weeks with clear success metrics.",
    metrics: [
      { label: "Search success", before: "42%", after: "79%" },
      { label: "Support tickets", before: "1.2k/mo", after: "720/mo" },
      { label: "Session length", before: "4.2 min", after: "7.1 min" },
    ],
    tags: ["AI product", "Outcome metrics", "Cross-functional"],
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="section-reveal">
            <p className="eyebrow mb-3">Portfolio</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink tracking-tight">
              Strategy in
              <span className="text-accent"> action.</span>
            </h2>
          </div>
          <p className="section-reveal text-sm text-ink-muted max-w-sm leading-relaxed">
            Each case shows the strategic bet, audience insight, and outcomes —
            not just what shipped.
          </p>
        </div>

        <div className="space-y-6">
          {cases.map((c, i) => {
            const Card = (
              <div
                className="section-reveal neu-raised p-8 md:p-10 group cursor-pointer"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="font-mono text-xs text-ink-soft">{c.id}</span>
                      <span className="tag">{c.company}</span>
                      <span className="tag text-accent">{c.role}</span>
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                      Strategic focus · {c.strategy}
                    </p>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-ink leading-tight group-hover:text-accent transition-colors">
                      {c.title}
                    </h3>
                  </div>
                  <div className="neu-flat w-11 h-11 rounded-full flex items-center justify-center text-accent shrink-0 group-hover:shadow-neu-lg transition-shadow">
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted mb-8 max-w-2xl">
                  {c.description}
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="neu-pressed rounded-xl p-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-ink-soft mb-2">
                        {m.label}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono line-through text-ink-soft">
                          {m.before}
                        </span>
                        <span className="text-ink-soft">→</span>
                        <span className="text-sm font-bold font-mono text-accent">
                          {m.after}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );

            return c.href ? (
              <a key={c.id} href={c.href} className="block no-underline text-inherit">
                {Card}
              </a>
            ) : (
              <div key={c.id}>{Card}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
