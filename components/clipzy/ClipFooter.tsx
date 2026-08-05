const cols = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "/#about" },
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "Email",
        href: "mailto:topher.a.cook@gmail.com",
      },
      { label: "Phone", href: "tel:+18019951159" },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/christopherallencook",
      },
    ],
  },
];

export default function ClipFooter() {
  return (
    <footer className="px-4 pb-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="border-t border-[color:var(--clip-line)] pt-12">
          <div className="flex flex-col justify-between gap-12 md:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-[color:var(--clip-accent)] text-sm font-extrabold text-white">
                  C
                </span>
                <span className="clip-display text-lg">Chris Cook</span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                Brand manager, storyteller, and builder. Brand, story, and
                growth pulling in the same direction.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[color:var(--clip-muted)]">
                Lehi, Utah
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:gap-16">
              {cols.map((col) => (
                <div key={col.title}>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--clip-muted)]">
                    {col.title}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[color:var(--clip-ink-2)]">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          {...(l.href.startsWith("http")
                            ? { target: "_blank", rel: "noreferrer noopener" }
                            : {})}
                          className="transition-colors hover:text-[color:var(--clip-ink)]"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[color:var(--clip-line)] pt-6 text-xs text-[color:var(--clip-muted)] md:flex-row md:items-center">
            <span>&copy; 2026 Chris Cook</span>
            <span className="uppercase tracking-[0.14em]">
              Available for senior brand &amp; marketing roles
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
