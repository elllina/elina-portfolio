"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-gray-950 text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(124,58,237,0.15) 0%, transparent 70%)"
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="font-mono text-xs tracking-widest text-violet-400 uppercase mb-4">Get in touch</p>

        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-6">
          Let&apos;s build something
          <br />
          <span className="text-violet-400 italic">worth shipping.</span>
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto mb-12">
          I&apos;m currently open to senior PM roles, fractional product work, and interesting conversations. 
          Reach out — I reply fast.
        </p>

        {/* Main CTA */}
        <a
          href="mailto:elina@example.com"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium text-lg transition-all hover:shadow-2xl hover:shadow-violet-900/50 active:scale-95 mb-10"
        >
          elina@example.com
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 14L14 4M14 4H7M14 4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

        {/* Social links */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
          {[
            { label: "LinkedIn", href: "#" },
            { label: "GitHub", href: "#" },
            { label: "Resume PDF", href: "#" },
            { label: "Twitter / X", href: "#" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-gray-500 hover:text-violet-400 transition-colors underline underline-offset-4 decoration-gray-700 hover:decoration-violet-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
