"use client";

const testimonials = [
  {
    quote:
      "Elina is the rare PM who bridges both worlds fluently. She shipped our most technically complex feature in record time because she could work directly with engineers as peers, not intermediaries.",
    author: "Alex Chen",
    role: "CTO",
    company: "FinTech Startup",
    initials: "AC",
  },
  {
    quote:
      "She ran our most impactful discovery sprint ever. In 3 weeks, she interviewed 30 users, synthesized the insights into a clear opportunity space, and had stakeholder alignment in one meeting. That doesn't happen without serious skill.",
    author: "Sara Müller",
    role: "Head of Design",
    company: "SaaS Platform",
    initials: "SM",
  },
  {
    quote:
      "Most PMs write specs that raise more questions than answers. Elina's PRDs read like they were written by someone who had already built the thing once. Engineers on my team actually ask to work with her.",
    author: "James Okafor",
    role: "Engineering Lead",
    company: "Consumer App",
    initials: "JO",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs tracking-widest text-violet-500 uppercase mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-900">
            What teams say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className="section-reveal bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:border-violet-200 hover:bg-violet-50/30 transition-all card-hover"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Quote mark */}
              <div className="font-display text-5xl text-violet-200 leading-none mb-4 select-none">&ldquo;</div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">{t.quote}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.author}</p>
                  <p className="text-xs text-gray-400">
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
