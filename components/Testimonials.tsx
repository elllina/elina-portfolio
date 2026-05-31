"use client";

const testimonials = [
  {
    quote:
      "Elina bridges strategy and engineering fluently. She shipped our most complex feature in record time because she could work with engineers as peers — with a clear picture of why we were building it.",
    author: "Alex Chen",
    role: "CTO",
    company: "FinTech Startup",
    initials: "AC",
  },
  {
    quote:
      "She ran our most impactful discovery sprint — 30 users in 3 weeks, synthesized into an opportunity space, stakeholder alignment in one meeting. That's strategic PM work.",
    author: "Sara Müller",
    role: "Head of Design",
    company: "SaaS Platform",
    initials: "SM",
  },
  {
    quote:
      "Her PRDs connect vision to acceptance criteria. Engineers on my team ask to work with her because the direction is always clear.",
    author: "James Okafor",
    role: "Engineering Lead",
    company: "Consumer App",
    initials: "JO",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="page-container">
        <div className="mb-16 text-center section-reveal">
          <p className="eyebrow mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink">
            Trusted by teams
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="section-reveal neu-raised p-7"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="font-display text-4xl text-accent/25 leading-none mb-4 select-none">
                &ldquo;
              </div>
              <p className="text-sm leading-relaxed text-ink-muted mb-6 italic">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-ink/5">
                <div className="w-10 h-10 rounded-xl neu-flat flex items-center justify-center font-display font-bold text-sm text-accent">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{t.author}</p>
                  <p className="text-xs text-ink-soft">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
