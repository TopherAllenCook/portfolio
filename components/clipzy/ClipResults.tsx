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
    <section className="clip-band-ink clip-sec px-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14">
          <span className="clip-eyebrow">Selected outcomes</span>
          <h2 className="clip-display mt-4 max-w-[18ch] text-[clamp(2rem,5vw,3.5rem)]">
            Numbers that <span className="clip-serif">actually moved</span>
          </h2>
        </div>

        <dl className="clip-rule-list grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-4 lg:gap-x-10">
          {results.map((r) => (
            <div key={r.client} className="py-8">
              <dt className="clip-display text-[clamp(2.5rem,5vw,3.25rem)] leading-none text-[color:var(--clip-accent)]">
                {r.metric}
              </dt>
              <dd>
                <p className="mt-3 text-sm font-semibold">{r.detail}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[rgba(247,244,236,0.6)]">
                  {r.client}
                </p>
                <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-[rgba(247,244,236,0.72)]">
                  {r.note}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
