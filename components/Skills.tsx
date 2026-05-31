"use client";

const skillGroups = [
  {
    category: "Product Strategy",
    highlight: true,
    skills: [
      "Vision & Roadmap",
      "OKRs & Outcomes",
      "Competitive Analysis",
      "Segment Strategy",
      "Pricing",
      "Build vs Buy",
    ],
  },
  {
    category: "Discovery & Research",
    skills: [
      "User Interviews",
      "Jobs-to-be-Done",
      "Journey Mapping",
      "Personas",
      "Usability Testing",
      "Quant Research",
    ],
  },
  {
    category: "Execution & Leadership",
    skills: [
      "Agile / Scrum",
      "PRDs & Specs",
      "Go-to-Market",
      "Stakeholder Mgmt",
      "Prioritization",
      "Launch Strategy",
    ],
  },
  {
    category: "Data & AI",
    skills: [
      "SQL",
      "Mixpanel / Amplitude",
      "A/B Testing",
      "AI Product Design",
      "Prompt Engineering",
      "Claude / Cursor",
    ],
  },
  {
    category: "Design & Technical",
    skills: ["Figma", "Prototyping", "React basics", "APIs", "Design Systems"],
  },
  {
    category: "Tools",
    skills: ["Linear", "Jira", "Notion", "Miro", "Confluence", "Loom"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="page-container">
        <div className="mb-16 section-reveal">
          <p className="eyebrow mb-3">Capabilities</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink tracking-tight">
            Built for
            <span className="text-accent"> product leadership.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`section-reveal neu-raised p-6 ${
                group.highlight ? "md:col-span-2 lg:col-span-1 ring-2 ring-accent/20" : ""
              }`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <h3 className="font-display font-bold text-sm text-ink mb-4 flex items-center gap-2">
                {group.highlight && (
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                )}
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag text-[11px]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="section-reveal mt-8 neu-raised p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-br from-surface-raised to-surface">
          <div>
            <p className="eyebrow mb-2">AI × PM</p>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-2">
              I ship with AI, not just for AI
            </h3>
            <p className="text-sm text-ink-muted max-w-md">
              Strategy, specs, and synthesis — accelerated with tools that keep
              the team focused on outcomes.
            </p>
          </div>
          <div className="neu-pressed rounded-2xl px-8 py-5 text-center shrink-0">
            <div className="font-display text-4xl font-extrabold text-accent">1</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-1">
              day to build this site
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
