// Clipzy ships pricing tiers here. Chris isn't selling editing packages, so this
// slot becomes honest engagement modes with no invented prices.
const modes = [
  {
    name: "In-house",
    tag: "Full-time leadership",
    blurb: "Own brand, story, and the growth engine end to end.",
    points: [
      "Senior brand / product / marketing leadership",
      "Brand, growth, and lifecycle under one roof",
      "Team building and cross-functional alignment",
    ],
    cta: "Start a conversation",
    featured: false,
  },
  {
    name: "Fractional",
    tag: "Part-time direction",
    blurb: "Senior thinking for teams not ready for a full-time hire.",
    points: [
      "Marketing direction on a recurring cadence",
      "Positioning, roadmap, and creative oversight",
      "Hands-on where it counts, not just slideware",
    ],
    cta: "Book an intro call",
    featured: true,
  },
  {
    name: "Project builds",
    tag: "Scoped & shipped fast",
    blurb: "Defined deliverables, AI-native tooling, quick turnaround.",
    points: [
      "Sites, funnels, and landing experiences",
      "AI marketing systems and workflow automation",
      "Audits: paid media, brand, and AEO",
    ],
    cta: "Scope a project",
    featured: false,
  },
];

export default function ClipEngagement() {
  return (
    <section className="clip-sec px-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="clip-eyebrow">Ways to work together</span>
          <h2 className="clip-display mx-auto mt-4 max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)]">
            Hire me full-time, <span className="clip-serif">or by the project</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {modes.map((m) => (
            <div
              key={m.name}
              className={`clip-card flex flex-col p-8 ${
                m.featured
                  ? "border-[color:var(--clip-accent)] shadow-[0_1px_2px_rgba(22,20,15,0.03),0_24px_50px_-30px_rgba(231,85,43,0.45)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="clip-display text-2xl">{m.name}</h3>
                {m.featured && (
                  <span className="clip-pill !px-2.5 !py-1 text-[11px] !text-[color:var(--clip-accent)]">
                    Most common
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-semibold text-[color:var(--clip-muted)]">
                {m.tag}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                {m.blurb}
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-[color:var(--clip-ink-2)]">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <a
                href="mailto:topher.a.cook@gmail.com"
                className={`clip-btn mt-8 justify-center ${
                  m.featured ? "clip-btn-accent" : "clip-btn-dark"
                }`}
              >
                {m.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      className="mt-0.5 shrink-0 text-[color:var(--clip-accent)]"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <path
        d="M3 8.5L6 11.5L13 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
