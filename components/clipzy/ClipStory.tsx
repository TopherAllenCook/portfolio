const stats = [
  { value: "$120M+", label: "Product revenue contributed" },
  { value: "150%+", label: "Qualified lead growth YoY" },
  { value: "40+", label: "Products launched" },
  { value: "15 yrs", label: "Brand & marketing experience" },
];

export default function ClipStory() {
  return (
    <section
      id="about"
      className="px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="clip-card overflow-hidden p-8 md:p-14">
          <span className="clip-eyebrow">My short story</span>
          <p className="clip-display mt-6 max-w-[24ch] text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.15]">
            I&rsquo;m a brand manager and storyteller who happens to{" "}
            <span className="clip-serif">ship the engine</span> underneath.
          </p>
          <div className="mt-6 grid max-w-3xl gap-5 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)] md:text-base">
            <p>
              Fifteen years of positioning, narrative work, and product
              launches: 40+ products at doTERRA, brand stewardship of a #1 NYT
              bestselling author through his final Terminal List launch,
              enrollment marketing for a national online university, and a
              multi-location music school network where I grew qualified leads
              more than 150% year over year.
            </p>
            <p>
              I&rsquo;m also unusually hands-on for someone at this level. I
              build my own sites and scrapers, write SQL when I need to,
              prompt-engineer my way through analysis, and ship production work
              with AI-native tooling. That combination is the thing that lets
              brand and growth actually move in the same direction.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[color:var(--clip-line)] pt-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="clip-display text-[clamp(2.25rem,5vw,3.5rem)] text-[color:var(--clip-ink)]">
                  {s.value}
                </div>
                <div className="mt-1.5 text-xs uppercase tracking-[0.1em] text-[color:var(--clip-muted)]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
