const steps = [
  {
    n: "01",
    title: "Find the real story",
    blurb:
      "Audit the brand, the market, and the customer until the one true positioning surfaces. Everything downstream depends on getting this right.",
  },
  {
    n: "02",
    title: "Build the system",
    blurb:
      "Stand up the site, funnels, lifecycle programs, and AI workflows that carry that story to market. Hands-on, AI-native, shipped fast.",
  },
  {
    n: "03",
    title: "Move the number",
    blurb:
      "Test creative, tune the funnel, and report against the metric that actually matters. Brand and growth pulling in the same direction.",
  },
];

export default function ClipProcess() {
  return (
    <section className="clip-sec-tight px-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <span className="clip-eyebrow">How I work</span>
            <h2 className="clip-display mt-4 max-w-[18ch] text-[clamp(2rem,5vw,3.25rem)]">
              One method, <span className="clip-serif">brand to number</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[color:var(--clip-ink-2)] md:col-span-4 md:col-start-9">
            Three moves, in order. Skipping the first is why most brand work
            stalls at the second.
          </p>
        </div>

        <ol className="clip-rule-list clip-rule-close">
          {steps.map((s) => (
            <li
              key={s.n}
              className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-12 md:py-11"
            >
              <span
                className="clip-display text-[clamp(2rem,4vw,3rem)] leading-none text-[color:var(--clip-line-strong)] md:col-span-2"
                aria-hidden
              >
                {s.n}
              </span>
              <h3 className="clip-display text-2xl md:col-span-4 md:text-[1.75rem]">
                {s.title}
              </h3>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[color:var(--clip-ink-2)] md:col-span-6">
                {s.blurb}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
