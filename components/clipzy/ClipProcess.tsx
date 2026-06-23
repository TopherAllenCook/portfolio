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
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="clip-eyebrow">How I work</span>
          <h2 className="clip-display mx-auto mt-4 max-w-[18ch] text-[clamp(2rem,5vw,3.25rem)]">
            One method, <span className="clip-serif">brand to number</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="clip-card p-7 md:p-8">
              <span className="clip-display text-[color:var(--clip-accent)] text-2xl">
                {s.n}
              </span>
              <h3 className="clip-display mt-5 text-2xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                {s.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
