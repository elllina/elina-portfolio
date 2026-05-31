"use client";

type SkillItem = {
  title: string;
  icon: "leadership" | "flows" | "design" | "analytics" | "ai" | "prototype";
};

const skillItems: SkillItem[] = [
  { title: "Fractional Product Leadership", icon: "leadership" },
  { title: "Product Structure & Flows", icon: "flows" },
  { title: "Product Design & UX", icon: "design" },
  { title: "Analytics & Insights", icon: "analytics" },
  { title: "AI Workflows & Internal Tools", icon: "ai" },
  { title: "Concept-to-Prototype Partner", icon: "prototype" },
];

function SkillIcon({ type }: { type: SkillItem["icon"] }) {
  const props = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (type) {
    case "leadership":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1" />
          <path d="M16 11l2 2 4-4" />
        </svg>
      );
    case "flows":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M6.5 10v2.5h5M17.5 10v2.5h-5" />
        </svg>
      );
    case "design":
      return (
        <svg {...props}>
          <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
          <rect x="4" y="16" width="16" height="5" rx="1.5" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...props}>
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="M8 15v-3M12 15V8M16 15v-5" />
        </svg>
      );
    case "ai":
      return (
        <svg {...props}>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "prototype":
      return (
        <svg {...props}>
          <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
        </svg>
      );
  }
}

function MarqueeItem({ item }: { item: SkillItem }) {
  return (
    <div className="skills-marquee__item">
      <span className="skills-marquee__icon" aria-hidden>
        <SkillIcon type={item.icon} />
      </span>
      <span className="skills-marquee__divider" aria-hidden />
      <span className="skills-marquee__title">{item.title}</span>
    </div>
  );
}

function MarqueeTrack({ items }: { items: SkillItem[] }) {
  return (
    <div className="skills-marquee__track">
      {items.map((item) => (
        <MarqueeItem key={item.title} item={item} />
      ))}
    </div>
  );
}

export default function SkillsMarquee() {
  return (
    <section
      id="skills-marquee"
      className="skills-marquee py-12 md:py-14 overflow-hidden"
      aria-label="Skills"
    >
      <div className="page-container mb-6 md:mb-8">
        <p className="eyebrow mb-2 text-center md:text-left">What I do</p>
        <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink text-center md:text-left">
          Skills in motion
        </h2>
      </div>

      <div className="skills-marquee__viewport">
        <div className="skills-marquee__fade skills-marquee__fade--left" aria-hidden />
        <div className="skills-marquee__fade skills-marquee__fade--right" aria-hidden />

        <div className="skills-marquee__slider">
          <MarqueeTrack items={skillItems} />
          <MarqueeTrack items={skillItems} aria-hidden />
        </div>
      </div>
    </section>
  );
}
