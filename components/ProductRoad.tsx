"use client";
import ClassicFlowDiagram from "@/components/flow/ClassicFlowDiagram";
import VibeFlowDiagram from "@/components/flow/VibeFlowDiagram";

export default function ProductRoad() {
  return (
    <section id="road" className="product-road py-24 md:py-32">
      <div className="page-container">
        <header className="section-reveal mb-12 md:mb-16 max-w-3xl">
          <p className="eyebrow mb-4">End-to-end delivery</p>
          <h2 className="font-display font-extrabold leading-[0.95] tracking-tight text-ink">
            <span className="block text-[clamp(2.25rem,6vw,4.5rem)] uppercase">
              I own
            </span>
            <span className="block text-[clamp(1.5rem,4vw,2.75rem)] text-accent italic font-bold normal-case mt-1">
              the whole road.
            </span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-semibold text-ink-muted leading-relaxed">
            I run the full product cycle{" "}
            <strong className="text-ink font-extrabold">and</strong> vibe code —
            because my engineering background means I don&apos;t have to wait for a
            dev team when the idea needs to move. Same ownership, two speeds.
          </p>
        </header>

        <div className="product-road__columns">
          {/* Column 1 — Classic */}
          <div className="product-road__col section-reveal">
            <div className="product-road__col-head">
              <span className="product-road__era font-mono">Full PM ownership</span>
              <h3 className="product-road__col-title">
                The Complete Product Management Cycle
              </h3>
              <p className="product-road__col-desc">
                Every step from idea to scale — discovery, strategy, design, build,
                launch, and growth. This is the foundation I still lead with today.
              </p>
            </div>
            <div className="product-road__diagram neu-raised">
              <ClassicFlowDiagram />
            </div>
          </div>

          {/* Column 2 — Vibe */}
          <div className="product-road__col section-reveal">
            <div className="product-road__col-head">
              <span className="product-road__era product-road__era--vibe font-mono">
                Vibe PM · Dev background
              </span>
              <h3 className="product-road__col-title">
                I vibe code too — by design.
              </h3>
              <p className="product-road__col-desc">
                Started as a developer, so prototyping isn&apos;t outsourced — I
                build MVPs with AI-native tools, validate fast, and hand off to
                engineering when it&apos;s ready to scale.
              </p>
            </div>
            <div className="product-road__diagram neu-raised">
              <VibeFlowDiagram />
            </div>
            <p className="product-road__vibe-foot font-display font-bold text-ink mt-6">
              <span className="text-accent">Vibe PM</span> = full-cycle product
              leadership + hands-on building from an engineering foundation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
