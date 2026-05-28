"use client";

const articles = [
  {
    type: "Product Teardown",
    title: "Why Notion's onboarding converts less than it should",
    description:
      "Notion is powerful but overwhelming. I analyzed the first-run experience, identified 4 key drop-off points, and proposed a simplified onboarding flow with A/B test hypotheses.",
    readTime: "8 min",
    tags: ["Onboarding", "UX", "Notion"],
  },
  {
    type: "Framework",
    title: "The PRD template I use for every feature launch",
    description:
      "After 8 years and 3 companies, I've distilled my product requirements doc into a 1-pager that engineers actually read and stakeholders actually sign off on. Here's the template.",
    readTime: "5 min",
    tags: ["Process", "Templates", "Engineering"],
  },
  {
    type: "Opinion",
    title: "The metrics trap: why your North Star might be pointing the wrong way",
    description:
      "DAU and MAU look great until your best users churn. A post on second-order thinking in product metrics, and how I changed the measurement framework at my last company.",
    readTime: "6 min",
    tags: ["Metrics", "Strategy", "Data"],
  },
];

export default function Writing() {
  return (
    <section id="writing" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-widest text-violet-500 uppercase mb-3">Writing</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-900">
              How I think
            </h2>
          </div>
          <a href="#" className="text-sm font-medium text-violet-600 hover:text-violet-700 underline underline-offset-4">
            View all posts ↗
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {articles.map((a, i) => (
            <article
              key={a.title}
              className="section-reveal group bg-white border border-gray-100 hover:border-violet-200 rounded-2xl overflow-hidden card-hover cursor-pointer transition-all"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Top stripe */}
              <div className="h-1 bg-gradient-to-r from-violet-500 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-violet-500 bg-violet-50 px-2.5 py-1 rounded-lg border border-violet-100">
                    {a.type}
                  </span>
                  <span className="text-xs text-gray-300 font-medium">{a.readTime} read</span>
                </div>

                <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-violet-800 transition-colors leading-snug mb-3">
                  {a.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{a.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="px-6 pb-5">
                <div className="flex items-center gap-2 text-sm font-medium text-violet-500 group-hover:text-violet-700 transition-colors">
                  Read more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transform group-hover:translate-x-1 transition-transform">
                    <path d="M2 7H12M12 7L7 2M12 7L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
