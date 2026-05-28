"use client";

const cases = [
  {
    id: "01",
    company: "FinTech Startup",
    role: "Lead PM",
    title: "Rebuilt onboarding from scratch — 3× activation",
    description:
      "Users were dropping in the first 5 minutes. I ran 40+ discovery interviews, mapped the full journey, killed 6 unnecessary steps, and rewrote the copy. Shipped in 6 weeks.",
    metrics: [
      { label: "Activation rate", before: "18%", after: "54%" },
      { label: "Time to value", before: "11 min", after: "3.5 min" },
      { label: "Week-1 retention", before: "31%", after: "61%" },
    ],
    tags: ["User Research", "Growth", "A/B Testing"],
    color: "violet",
  },
  {
    id: "02",
    company: "SaaS Platform",
    role: "Senior PM",
    title: "0 → $2M ARR: launched enterprise tier in 4 months",
    description:
      "Identified a segment of power users paying personal plan prices for team workflows. Scoped, negotiated, and launched an enterprise tier with SSO, audit logs, and admin controls.",
    metrics: [
      { label: "New ARR", before: "$0", after: "$2.1M" },
      { label: "Enterprise customers", before: "0", after: "47" },
      { label: "Avg contract value", before: "—", after: "$44K" },
    ],
    tags: ["Enterprise", "Monetization", "B2B"],
    color: "gray",
  },
  {
    id: "03",
    company: "Consumer App",
    role: "PM",
    title: "AI-powered search reduced support tickets 40%",
    description:
      "Users couldn't find what they needed, so they emailed support. I spec'd an intent-aware search using embeddings, worked with ML team on the model, and shipped in 8 weeks.",
    metrics: [
      { label: "Search success rate", before: "42%", after: "79%" },
      { label: "Support tickets", before: "1,200/mo", after: "720/mo" },
      { label: "Session length", before: "4.2 min", after: "7.1 min" },
    ],
    tags: ["AI/ML", "Search", "Product Ops"],
    color: "violet",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-widest text-violet-500 uppercase mb-3">
              Selected work
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-900">
              Products I&apos;ve shipped
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            Each case study shows the problem, the decision process, and what moved the needle.
          </p>
        </div>

        {/* Cases */}
        <div className="space-y-6">
          {cases.map((c, i) => (
            <div
              key={c.id}
              className="group relative bg-gray-50 hover:bg-violet-50/50 border border-gray-100 hover:border-violet-200 rounded-2xl p-8 md:p-10 transition-all duration-300 card-hover cursor-pointer section-reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Top row */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-gray-300">{c.id}</span>
                    <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                      {c.company}
                    </span>
                    <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2.5 py-1 rounded-full border border-violet-100">
                      {c.role}
                    </span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-gray-900 group-hover:text-violet-800 transition-colors leading-tight">
                    {c.title}
                  </h3>
                </div>
                <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 group-hover:border-violet-400 group-hover:bg-violet-600 flex items-center justify-center transition-all">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-gray-300 group-hover:text-white transition-colors">
                    <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-2xl">{c.description}</p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {c.metrics.map((m) => (
                  <div key={m.label} className="bg-white rounded-xl p-4 border border-gray-100">
                    <div className="text-xs text-gray-400 font-medium mb-2">{m.label}</div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-300 line-through font-mono">{m.before}</span>
                      <span className="text-xs text-gray-400">→</span>
                      <span className="text-sm font-semibold text-violet-700 font-mono">{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
