"use client";

const skillGroups = [
  {
    category: "Product Strategy",
    icon: "◈",
    skills: ["Product Vision & Roadmap", "OKR Frameworks", "Competitive Analysis", "Market Sizing", "Pricing Strategy", "Build vs Buy"],
  },
  {
    category: "Discovery & Research",
    icon: "◎",
    skills: ["User Interviews", "Jobs-to-be-Done", "Usability Testing", "Surveys & Quant Research", "Customer Journey Mapping", "Persona Development"],
  },
  {
    category: "Execution",
    icon: "◐",
    skills: ["Agile / Scrum", "Sprint Planning", "PRDs & Specs", "Go-to-Market", "Launch Strategy", "Cross-functional Leadership"],
  },
  {
    category: "Data & AI",
    icon: "◉",
    skills: ["SQL", "Mixpanel / Amplitude", "A/B Testing", "Claude Code", "Prompt Engineering", "AI Product Design"],
  },
  {
    category: "Design & Dev",
    icon: "◇",
    skills: ["Figma", "React (basics)", "REST APIs", "Next.js", "Design Systems", "Prototyping"],
  },
  {
    category: "Tools",
    icon: "◈",
    skills: ["Jira / Linear", "Notion", "Confluence", "Miro", "Slack", "Loom"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="font-mono text-xs tracking-widest text-violet-500 uppercase mb-3">Capabilities</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-900">
            What I bring to the table
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className="section-reveal group bg-gray-50 hover:bg-violet-50 border border-gray-100 hover:border-violet-200 rounded-2xl p-6 transition-all duration-300 card-hover"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl text-violet-400 group-hover:text-violet-600 transition-colors">
                  {group.icon}
                </span>
                <h3 className="font-semibold text-sm text-gray-900">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs text-gray-500 group-hover:text-gray-700 bg-white group-hover:bg-violet-50 border border-gray-100 group-hover:border-violet-200 px-2 py-1 rounded-lg transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight: AI native */}
        <div className="mt-8 relative overflow-hidden bg-gradient-to-r from-violet-600 to-violet-800 rounded-2xl p-8 md:p-10">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-violet-300 tracking-widest uppercase mb-2">AI × PM</p>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-white mb-2">
                I ship with AI, not just for AI
              </h3>
              <p className="text-violet-200 text-sm max-w-lg">
                I use Claude Code, Cursor, and AI tooling as core workflow — not buzzwords. 
                This entire portfolio was spec&apos;d, built, and deployed in one day as proof.
              </p>
            </div>
            <div className="flex-shrink-0 bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-center">
              <div className="font-display text-4xl font-bold text-white">1</div>
              <div className="text-violet-200 text-xs font-medium mt-1">day to build this</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
