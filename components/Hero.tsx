"use client";
import Image from "next/image";

function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden>
      <div className="hero-bg__dots" />
      {/* Soft neumorphic orbs */}
      <div
        className="hero-bg__orb w-[min(42vw,320px)] h-[min(42vw,320px)] -top-16 -right-12 lg:right-[8%] opacity-80"
      />
      <div
        className="hero-bg__orb w-[min(28vw,200px)] h-[min(28vw,200px)] bottom-[12%] -left-10 opacity-60"
      />
      <div
        className="hero-bg__ring w-[min(55vw,420px)] h-[min(55vw,420px)] top-[18%] left-[42%] -translate-x-1/2 opacity-40 hidden md:block"
      />
      <div
        className="hero-bg__ring w-24 h-24 top-[22%] right-[18%] opacity-50 hidden lg:block"
      />
      {/* Accent glow — subtle */}
      <div
        className="absolute top-1/3 left-[12%] w-48 h-48 rounded-full blur-3xl opacity-[0.12]"
        style={{ background: "var(--accent)" }}
      />
      <div
        className="absolute bottom-1/4 right-[20%] w-64 h-64 rounded-full blur-3xl opacity-[0.08]"
        style={{ background: "var(--shadow-dark)" }}
      />
      {/* PM-themed grid lines */}
      <svg
        className="absolute bottom-8 left-[clamp(1.25rem,4vw,50px)] w-32 h-32 text-ink-soft/20 hidden sm:block"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M10 60H110M60 10V110"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="60" cy="60" r="4" fill="currentColor" opacity="0.5" />
      </svg>
      <span
        className="absolute top-[28%] right-[clamp(1.25rem,4vw,50px)] font-mono text-[10px] tracking-[0.25em] uppercase text-ink-soft/40 hidden lg:block"
      >
        Vision → Ship
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-24 pb-12 md:pb-16">
      <HeroBackground />

      <div className="page-container relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(300px,42%)] gap-10 lg:gap-8 xl:gap-12 items-center">
          <div className="order-1 flex flex-col min-w-0 max-w-full lg:max-w-[640px]">
            <div className="neu-pill inline-flex items-center gap-2 w-fit px-4 py-2 mb-6 md:mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[11px] tracking-wider uppercase text-ink-muted">
                Open to senior PM roles
              </span>
            </div>

            <h1 className="font-display font-extrabold leading-[0.92] tracking-tight text-ink mb-4 md:mb-5 break-words">
              <span className="block text-[clamp(2.25rem,5.5vw,4.25rem)] uppercase">
                Elina
              </span>
              <span className="block text-[clamp(2.25rem,5.5vw,4.25rem)] uppercase">
                Sargsyan
              </span>
            </h1>

            <p className="font-display font-bold text-[clamp(1.05rem,2vw,1.5rem)] leading-tight tracking-tight mb-5 md:mb-6">
              <span className="text-accent">Product mind.</span>
              <span className="text-ink-soft font-medium mx-2">/</span>
              <span className="text-ink-muted">Builder&apos;s soul.</span>
            </p>

            {/* Horizontal divider — title block / body */}
            <div className="hero-divider" aria-hidden>
              <span className="hero-divider__dot" />
            </div>

            <p className="text-base md:text-lg leading-relaxed text-ink-muted max-w-xl mb-8 md:mb-10">
              I align product vision, goals, and features with the people who
              need them — then lead cross-functional teams to deliver outcomes
              that move the business.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#strategy" className="btn-primary">
                How I lead
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#work" className="btn-ghost">
                Case studies
              </a>
            </div>
          </div>

          {/* Vertical divider between copy and photo (desktop) */}
          <div className="hero-divider hero-divider--vertical order-3 lg:order-2 hidden lg:flex" aria-hidden>
            <span className="hero-divider__dot" />
          </div>

          <div className="order-2 lg:order-3 w-full min-w-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-full lg:w-[min(100%,420px)] shrink-0">
              <div className="neu-raised rounded-[1.75rem] p-2.5 sm:p-3 overflow-hidden">
                <Image
                  src="/elina.png"
                  alt="Elina Sargsyan"
                  width={420}
                  height={520}
                  priority
                  className="w-full h-auto max-h-[min(48vh,480px)] lg:max-h-[min(72vh,560px)] object-contain object-bottom rounded-[1.25rem]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section divider */}
        <div
          className="mt-14 md:mt-20 flex items-center gap-4 w-full"
          aria-hidden
        >
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--shadow-dark) 30%, transparent)",
            }}
          />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft shrink-0">
            Scroll
          </span>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--shadow-dark) 30%, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
