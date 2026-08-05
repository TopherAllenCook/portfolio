const capabilities = [
  {
    title: "Brand & Story",
    blurb:
      "Positioning, narrative architecture, voice, brand stewardship, and creative direction. The work that makes everything else mean something.",
  },
  {
    title: "Product Marketing",
    blurb:
      "Launches and go-to-market, positioning, market and customer research, and the messaging frameworks that tie product, sales, and brand together.",
  },
  {
    title: "Growth",
    blurb:
      "Paid media, SEO, CRO, and funnel architecture built as one growth system, with creative testing and analytics at the core.",
  },
  {
    title: "Lifecycle",
    blurb:
      "Email and CRM programs, segmentation, and automation across Marketo and HubSpot. The engine that keeps a relationship moving after the first touch.",
  },
  {
    title: "AI & Automation",
    blurb:
      "Practical AI inside the marketing stack: Claude, custom agents, prompt engineering, AEO, and workflow automation that lets a small team move like a large one.",
  },
  {
    title: "Leadership",
    blurb:
      "Direct-report teams, cross-functional alignment, and executive presentation, pulling brand, product, and growth toward a shared number.",
  },
];

export default function ClipServices() {
  return (
    <section id="services" className="clip-sec-tight px-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-11">
          <span className="clip-eyebrow">Capabilities</span>
          <h2 className="clip-display mt-4 max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)]">
            Everything you need to{" "}
            <span className="clip-serif">move the number</span>
          </h2>
        </div>

        <dl className="clip-rule-list clip-rule-close grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-14">
          {capabilities.map((c) => (
            <div key={c.title} className="py-7">
              <dt className="clip-display text-xl">{c.title}</dt>
              <dd className="mt-2.5 max-w-[46ch] text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                {c.blurb}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
