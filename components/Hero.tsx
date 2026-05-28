"use client";
import { useEffect, useRef } from "react";

const stats = [
  { value: "8+", label: "Years building products" },
  { value: "3×", label: "Avg. metric improvement" },
  { value: "12", label: "Shipped products" },
  { value: "AI", label: "Native workflow" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const children = el.querySelectorAll(".reveal");
    children.forEach((child, i) => {
      setTimeout(() => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "translateY(0)";
      }, i * 120);
    });
  }, []);

  return (
    <section className="relative min-h-screen mesh-bg flex flex-col justify-center overflow-hidden pt-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-violet-100/40 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 left-1/5 w-64 h-64 rounded-full bg-violet-200/30 blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(90deg, #7c3aed 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-32" ref={ref}>
        <div className="max-w-4xl">
          {/* Status badge */}
          <div
            className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-violet-200 shadow-sm shadow-violet-100 mb-8"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            <span className="glow-dot" />
            <span className="text-sm font-medium text-gray-600">
              Open to new opportunities
            </span>
          </div>

          {/* Headline */}
          <h1
            className="reveal font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight text-gray-900 mb-6"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            Product mind.
            <br />
            <span className="text-violet-600 italic">Builder&apos;s soul.</span>
          </h1>

          {/* Sub */}
          <p
            className="reveal font-body text-xl md:text-2xl text-gray-500 font-light leading-relaxed max-w-2xl mb-4"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            I&apos;m <span className="text-gray-900 font-medium">Elina Sargsyan</span> — PM with engineering roots.
            I ship products that move metrics, build teams that move fast, and use AI to do both better.
          </p>

          {/* AI built tag */}
          <div
            className="reveal flex items-center gap-2 mb-12"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            <span className="font-mono text-xs text-violet-500 bg-violet-50 px-3 py-1.5 rounded-lg border border-violet-100">
              ✦ This portfolio was built with Claude Code in one day
            </span>
          </div>

          {/* CTAs */}
          <div
            className="reveal flex flex-wrap items-center gap-4 mb-20"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-violet-600 text-white font-medium hover:bg-violet-700 transition-all hover:shadow-xl hover:shadow-violet-200 active:scale-95"
            >
              View my work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-gray-200 text-gray-700 font-medium hover:border-violet-300 hover:text-violet-700 transition-all hover:bg-violet-50 active:scale-95"
            >
              About me
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-gray-200 text-gray-700 font-medium hover:border-violet-300 hover:text-violet-700 transition-all hover:bg-violet-50 active:scale-95"
            >
              LinkedIn ↗
            </a>
          </div>

          {/* Stats */}
          <div
            className="reveal grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100"
            style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
          >
            {stats.map((s) => (
              <div key={s.label} className="bg-white/80 backdrop-blur px-6 py-5 hover:bg-violet-50/80 transition-colors group">
                <div className="font-display text-3xl font-bold text-gray-900 group-hover:text-violet-700 transition-colors mb-1">
                  {s.value}
                </div>
                <div className="text-xs text-gray-400 font-medium leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-medium text-gray-400 tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-transparent rounded-full" />
      </div>
    </section>
  );
}
