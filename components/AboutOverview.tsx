"use client";
import Image from "next/image";

const beats = [
  {
    label: "Clarity",
    body: 'I take ambiguous, messy, "we-don\'t-know-what-we-want" problems and turn them into something a team can actually build.',
  },
  {
    label: "Depth",
    body: "I go deep — on the architecture, the data model, the user flow, the edge case everyone ignored in sprint planning.",
  },
  {
    label: "Momentum",
    body: 'I ship. Not "eventually ship." Ship with a date, a demo, and a retrospective.',
  },
  {
    label: "Curiosity",
    body: "I'm genuinely obsessed with what's possible — new tools, AI workflows, emerging products. If I haven't heard of it today, I will by tomorrow. Literally.",
  },
];

const storyImages = [
  { src: "/IMG_6177.png", alt: "Elina at work" },
  { src: "/IMG_6181.png", alt: "Elina collaborating" },
];

function StoryDivider() {
  return (
    <div className="story-divider my-10 md:my-12" aria-hidden>
      <span className="story-divider__line" />
      <span className="story-divider__dot" />
      <span className="story-divider__line" />
    </div>
  );
}

function StoryGallery({
  variant = "column",
  className = "",
}: {
  variant?: "row" | "column";
  className?: string;
}) {
  return (
    <aside
      className={`story-gallery story-gallery--${variant} ${className}`}
      aria-label="Photos"
    >
      {storyImages.map((img, i) => (
        <figure
          key={img.src}
          className={`story-gallery__frame neu-raised overflow-hidden ${
            i === 1 ? "story-gallery__frame--offset" : ""
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            width={480}
            height={600}
            className="story-gallery__img"
            sizes="(max-width: 1024px) 45vw, 360px"
          />
        </figure>
      ))}
    </aside>
  );
}

export default function AboutOverview() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="page-container">
        <header className="section-reveal mb-10 md:mb-14">
          <p className="eyebrow mb-3">About me</p>
          <h2 className="font-display text-4xl md:text-[2.75rem] font-extrabold text-ink tracking-tight leading-tight max-w-4xl">
            The short version,
            <span className="text-accent"> told properly.</span>
          </h2>
        </header>

        {/* Mobile / tablet — images above story */}
        <StoryGallery
          variant="row"
          className="section-reveal lg:hidden mb-12 md:mb-14"
        />

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(260px,34%)] xl:grid-cols-[minmax(0,1fr)_minmax(300px,380px)] gap-12 xl:gap-16 items-start">
          <article className="story-prose min-w-0">
            <p className="section-reveal story-lead">
              Hey{" "}
              <span role="img" aria-label="wave">
                👋
              </span>{" "}
              I&apos;m <strong className="text-accent font-extrabold">Elina</strong>{" "}
              — Technical PM, systems thinker, and occasional vibe coder when the
              idea can&apos;t wait for a developer.
            </p>

            <StoryDivider />

            <div className="space-y-10 md:space-y-12">
              {beats.map((beat, i) => (
                <p
                  key={beat.label}
                  className="section-reveal story-beat"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <span className="story-beat__label">{beat.label}.</span>{" "}
                  {beat.body}
                </p>
              ))}
            </div>

            <StoryDivider />

            <p className="section-reveal story-highlight">
              My friends say I&apos;m a walking structure system — tell me an idea
              and the wireframe is already running in my head before you finish the
              sentence.
            </p>

            <p className="section-reveal story-close mt-10 md:mt-12">
              And if there&apos;s something I don&apos;t know?{" "}
              <strong className="story-close__punch">24-hour problem.</strong>{" "}
              I&apos;ve never let &ldquo;I don&apos;t know&rdquo; be the end of a
              conversation — only the beginning of a very productive evening.
            </p>
          </article>

          {/* Desktop — sticky gallery on the right */}
          <StoryGallery
            variant="column"
            className="section-reveal hidden lg:flex"
          />
        </div>
      </div>
    </section>
  );
}
