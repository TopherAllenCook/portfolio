// Real, attributed outcomes pulled from the case studies. No invented quotes.
const results = [
  {
    metric: "+150%",
    detail: "Qualified leads YoY",
    client: "One Music Schools",
    note: "Re-architected paid media and funnel UX across a 10+ location network.",
  },
  {
    metric: "$120M+",
    detail: "Product revenue contributed",
    client: "doTERRA International",
    note: "Launch storytelling and positioning for 40+ products across categories.",
  },
  {
    metric: "60K+",
    detail: "Active subscriber base",
    client: "Jack Carr — Official",
    note: "Rebuilt the site and ran lifecycle through the Red Sky Morning launch.",
  },
  {
    metric: "46%",
    detail: "Avg. email open rate",
    client: "WGU Academy",
    note: "Segmentation and lifecycle programs beating industry benchmarks.",
  },
];

export default function ClipResults() {
  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="clip-eyebrow">Selected outcomes</span>
          <h2 className="clip-display mx-auto mt-4 max-w-[18ch] text-[clamp(2rem,5vw,3.5rem)]">
            Numbers that <span className="clip-serif">actually moved</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((r) => (
            <div key={r.client} className="clip-card flex flex-col p-7">
              <div className="clip-display text-[clamp(2.5rem,5vw,3.25rem)] text-[color:var(--clip-accent)]">
                {r.metric}
              </div>
              <div className="mt-1 text-sm font-semibold text-[color:var(--clip-ink)]">
                {r.detail}
              </div>
              <div className="mt-4 border-t border-[color:var(--clip-line)] pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--clip-muted)]">
                {r.client}
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--clip-ink-2)]">
                {r.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
