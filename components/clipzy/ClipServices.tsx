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
    <section id="services" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="clip-eyebrow">Capabilities</span>
          <h2 className="clip-display mx-auto mt-4 max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)]">
            Everything you need to{" "}
            <span className="clip-serif">move the number</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="clip-card flex min-h-[210px] flex-col p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[color:var(--clip-accent)]/10 text-[color:var(--clip-accent)]">
                <span className="clip-display text-lg">+</span>
              </div>
              <h3 className="clip-display text-xl">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                {c.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
