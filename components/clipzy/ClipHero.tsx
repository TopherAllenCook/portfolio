const brands = [
  "doTERRA",
  "Jack Carr",
  "WGU Academy",
  "One Music Schools",
  "GlyMed Plus",
  "InsCipher",
  "Nexus",
  "Terpene Belt Farms",
  "Get Found AI",
];

export default function ClipHero() {
  const loop = [...brands, ...brands];

  return (
    <section
      id="top"
      className="clip-hero-glow relative overflow-hidden px-4 pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <div className="mx-auto max-w-[1000px] text-center">
        <span className="clip-pill reveal">
          <span className="block h-1.5 w-1.5 rounded-full bg-[color:var(--clip-accent)]" />
          Available for senior brand &amp; marketing roles, 2026
        </span>

        <h1 className="clip-display reveal reveal-delay-1 mx-auto mt-8 max-w-[15ch] text-[clamp(2.75rem,8vw,5.5rem)]">
          Brands that tell{" "}
          <span className="clip-serif">one story</span> and{" "}
          <span className="clip-serif">actually scale.</span>
        </h1>

        <p className="reveal reveal-delay-2 mx-auto mt-7 max-w-xl text-base leading-relaxed text-[color:var(--clip-ink-2)] md:text-lg">
          I&rsquo;m Chris Cook, a brand manager and storyteller with a
          builder&rsquo;s bias. Fifteen years of positioning, product launches,
          and the growth systems that turn a story into measurable demand.
        </p>

        <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:topher.a.cook@gmail.com"
            className="clip-btn clip-btn-dark"
          >
            Get in touch
            <Arrow />
          </a>
          <a href="/#work" className="clip-btn clip-btn-outline">
            View work
          </a>
        </div>
      </div>

      {/* Worked-with marquee */}
      <div className="reveal reveal-delay-4 mx-auto mt-24 max-w-[1200px] border-t border-[color:var(--clip-line)] pt-9 md:mt-28">
        <p className="mx-auto mb-6 max-w-[36ch] text-center text-[11px] uppercase leading-relaxed tracking-[0.13em] text-[color:var(--clip-muted)] md:text-xs md:tracking-[0.16em]">
          Trusted with brands across consumer goods, media, and B2B
        </p>
        <div className="clip-marquee-mask overflow-hidden marquee-track">
          <div className="marquee">
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="clip-display whitespace-nowrap px-7 text-lg text-[color:var(--clip-muted)] md:text-xl"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
