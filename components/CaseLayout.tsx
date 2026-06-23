import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClipNav from "@/components/clipzy/ClipNav";
import ClipFooter from "@/components/clipzy/ClipFooter";
import { works } from "@/lib/works";

function Arrow({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BackArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M9.5 2.5L2.5 9.5M2.5 9.5h6M2.5 9.5V3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Shared Clipzy-styled shell for every case study / project page.
 * Renders the chrome, header, optional hero image, the project body
 * (children), an "At a glance" summary, and prev/next navigation.
 */
export default function CaseLayout({
  slug,
  children,
  imageAlt,
  showImage = true,
}: {
  slug: string;
  children?: React.ReactNode;
  imageAlt?: string;
  showImage?: boolean;
}) {
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const idx = works.findIndex((w) => w.slug === slug);
  const next = works[(idx + 1) % works.length];

  return (
    <div className="clipzy">
      <ClipNav />
      <main>
        <article className="px-4 pt-32 pb-16 md:pt-40">
          <div className="mx-auto max-w-[1100px]">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--clip-muted)] transition-colors hover:text-[color:var(--clip-ink)]"
            >
              <BackArrow />
              All work
            </Link>

            {/* Header */}
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <span className="clip-eyebrow text-[color:var(--clip-accent)]">
                  {work.category}
                </span>
                <h1 className="clip-display mt-4 text-[clamp(2.5rem,6vw,4.25rem)]">
                  {work.client}
                </h1>
                <p className="mt-4 text-sm uppercase tracking-[0.1em] text-[color:var(--clip-muted)]">
                  {work.role}
                  <br />
                  {work.period}
                </p>
                {work.link ? (
                  <a
                    href={work.link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="clip-btn clip-btn-outline mt-6 !py-2.5 text-sm"
                  >
                    Visit {work.link.label}
                    <Arrow size={12} />
                  </a>
                ) : null}
              </div>
              <div className="md:col-span-7 md:pt-2">
                <p className="clip-display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.15]">
                  {work.headline}
                </p>
              </div>
            </div>

            {/* Hero image */}
            {showImage ? (
              <div className="clip-card mt-12 overflow-hidden p-2.5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[16px] md:aspect-[21/9]">
                  <Image
                    src={work.image}
                    alt={imageAlt ?? `${work.client} hero`}
                    fill
                    sizes="(min-width: 1024px) 1100px, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            ) : null}

            {/* Project body */}
            {children}

            {/* At a glance */}
            <section className="clip-card mt-16 p-8 md:mt-24 md:p-12">
              <span className="clip-eyebrow">At a glance</span>
              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[color:var(--clip-ink-2)] md:text-base">
                {work.summary}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[color:var(--clip-line)] pt-8 md:grid-cols-4">
                {work.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="clip-display text-[clamp(1.75rem,4vw,2.75rem)] text-[color:var(--clip-accent)]">
                      {m.value}
                    </div>
                    <div className="mt-1.5 text-xs uppercase tracking-[0.1em] text-[color:var(--clip-muted)]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-10 grid gap-3 border-t border-[color:var(--clip-line)] pt-8 sm:grid-cols-2">
                {work.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]"
                  >
                    <svg
                      className="mt-1 shrink-0 text-[color:var(--clip-accent)]"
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
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Prev / next */}
            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[color:var(--clip-line)] pt-8 sm:flex-row sm:items-center">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--clip-muted)] transition-colors hover:text-[color:var(--clip-ink)]"
              >
                <BackArrow />
                All work
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--clip-ink)] transition-colors hover:text-[color:var(--clip-accent)]"
              >
                Next: {next.client}
                <Arrow />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <ClipFooter />
    </div>
  );
}
