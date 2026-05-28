"use client";

const timeline = [
  { year: "2024–Now", role: "Senior Product Manager", company: "Current Company", note: "Leading AI product strategy" },
  { year: "2022–2024", role: "Product Manager", company: "SaaS Platform", note: "0→$2M ARR enterprise tier" },
  { year: "2020–2022", role: "PM / Software Engineer", company: "FinTech Startup", note: "Transitioned from eng → PM" },
  { year: "2017–2020", role: "Software Engineer", company: "Agency", note: "Full-stack dev, React/Node" },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-gray-950 text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-violet-900/20 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 rounded-full bg-violet-800/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: "linear-gradient(rgba(167,139,250,1) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div className="section-reveal">
            <p className="font-mono text-xs tracking-widest text-violet-400 uppercase mb-4">About me</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-8">
              PM who still
              <br />
              <span className="text-violet-400 italic">reads the code.</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I started as a software engineer, which means I&apos;m the PM who actually understands your sprint velocity, 
                reads pull requests, and doesn&apos;t ask engineering to &quot;just add a button.&quot;
              </p>
              <p>
                That background shapes everything. I write specs engineers don&apos;t hate. I push back on scope 
                because I understand what it costs. I collaborate with design from the first wireframe, not the last.
              </p>
              <p>
                I&apos;m also AI-native in my workflow — I use Claude Code, Cursor, and custom GPTs as core tools, 
                not novelties. This portfolio was built in a single day using Claude Code. That&apos;s not a party trick; 
                it&apos;s how I work.
              </p>
            </div>

            {/* Quote */}
            <div className="mt-10 border-l-2 border-violet-500 pl-5">
              <p className="text-white font-display text-xl italic leading-relaxed">
                &ldquo;The best PMs don&apos;t just prioritize features — they eliminate the wrong ones.&rdquo;
              </p>
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              {["Resume ↗", "LinkedIn ↗", "GitHub ↗"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-sm font-medium text-gray-400 hover:text-violet-400 underline underline-offset-4 decoration-gray-600 hover:decoration-violet-400 transition-all"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="section-reveal">
            <p className="font-mono text-xs tracking-widest text-violet-400 uppercase mb-8">Career path</p>
            <div className="relative">
              {/* Line */}
              <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500 via-violet-700 to-transparent" />

              <div className="space-y-8 pl-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative group">
                    {/* Dot */}
                    <div className="absolute -left-8 top-1.5 w-2 h-2 rounded-full bg-violet-500 group-hover:scale-150 transition-transform" />
                    <p className="font-mono text-xs text-violet-500 mb-1">{item.year}</p>
                    <p className="font-semibold text-white text-sm mb-0.5">{item.role}</p>
                    <p className="text-gray-500 text-sm">{item.company}</p>
                    <p className="text-violet-400/60 text-xs mt-1 font-mono">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI tools badge */}
            <div className="mt-12 bg-violet-950/60 border border-violet-800/50 rounded-xl p-5">
              <p className="font-mono text-xs text-violet-400 uppercase tracking-widest mb-3">AI-native workflow</p>
              <div className="flex flex-wrap gap-2">
                {["Claude Code", "Cursor", "ChatGPT", "Midjourney", "Notion AI", "Linear AI"].map((tool) => (
                  <span key={tool} className="text-xs bg-violet-900/50 text-violet-300 px-2.5 py-1 rounded-lg border border-violet-800/50">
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
