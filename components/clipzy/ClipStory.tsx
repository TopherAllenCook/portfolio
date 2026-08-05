// The headline numbers live in ClipResults, attributed to a client. These are the
// two facts that section can't carry, kept as a compact credential line.
const credentials = [
  { value: "15 yrs", label: "Brand & marketing" },
  { value: "40+", label: "Products launched" },
];

export default function ClipStory() {
  return (
    <section id="about" className="clip-sec px-4">
      <div className="mx-auto grid max-w-[1200px] gap-x-10 gap-y-9 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="clip-eyebrow">My short story</span>
          <p className="clip-display mt-5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1]">
            I&rsquo;m a brand manager and storyteller who happens to{" "}
            <span className="clip-serif">ship the engine</span> underneath.
          </p>

          <dl className="mt-11 flex flex-wrap gap-x-12 gap-y-5 border-t border-[color:var(--clip-line)] pt-7">
            {credentials.map((c) => (
              <div key={c.label}>
                <dt className="sr-only">{c.label}</dt>
                <dd>
                  <span className="clip-display block text-[clamp(1.75rem,3vw,2.25rem)]">
                    {c.value}
                  </span>
                  <span className="mt-1.5 block text-xs uppercase tracking-[0.12em] text-[color:var(--clip-muted)]">
                    {c.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-5 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)] md:col-span-6 md:col-start-7 md:pt-2 md:text-base">
          <p className="max-w-[68ch]">
            Fifteen years of positioning, narrative work, and product launches:
            40+ products at doTERRA, brand stewardship of a #1 NYT bestselling
            author through his final Terminal List launch, enrollment marketing
            for a national online university, and a multi-location music school
            network where I grew qualified leads more than 150% year over year.
          </p>
          <p className="max-w-[68ch]">
            I&rsquo;m also unusually hands-on for someone at this level. I build
            my own sites and scrapers, write SQL when I need to, prompt-engineer
            my way through analysis, and ship production work with AI-native
            tooling. That combination is the thing that lets brand and growth
            actually move in the same direction.
          </p>
        </div>
      </div>
    </section>
  );
}
