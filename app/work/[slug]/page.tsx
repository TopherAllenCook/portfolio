import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { works } from "@/lib/works";

// Exclude slugs that have their own dedicated page directory (static segments
// take precedence over this catch-all dynamic route).
const DEDICATED_PAGES = new Set([
  "nexus-marketing-engineer",
  "amavi",
  "doterra-wellness-program",
  "doterra-mothers-day-2020",
  "jack-carr-official",
]);

export function generateStaticParams() {
  return works
    .filter((w) => !DEDICATED_PAGES.has(w.slug))
    .map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) notFound();

  const idx = works.findIndex((w) => w.slug === slug);
  const next = works[(idx + 1) % works.length];

  return (
    <>
      <Nav />
      <main className="flex-1">
        <article className="pt-32 md:pt-40 pb-24 md:pb-32">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M10 2L2 10M2 10h6M2 10V4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              All work
            </Link>

            <div className="mt-10 grid grid-cols-12 gap-6 md:gap-10 mb-10">
              <div className="col-span-12 md:col-span-4">
                <span className="bracket mb-4 inline-flex">{work.category}</span>
                <h1 className="display-xl text-[clamp(2.25rem,5vw,4rem)]">
                  {work.client}
                </h1>
                <p className="mt-4 text-sm text-[color:var(--muted)] uppercase tracking-[0.08em]">
                  {work.role}
                  <br />
                  {work.period}
                </p>
                {work.link ? (
                  <a
                    href={work.link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-flex items-center gap-1 text-sm link-accent link-underline"
                  >
                    {work.link.label}
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 10L10 2M10 2H4M10 2v6"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ) : null}
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="font-display text-2xl md:text-4xl leading-[1.12] tracking-tight text-[color:var(--ink)]">
                  {work.headline}
                </p>
              </div>
            </div>

            <a
              href={work.link?.href ?? "#"}
              target={work.link ? "_blank" : undefined}
              rel={work.link ? "noreferrer noopener" : undefined}
              className="block relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-elev)] group"
            >
              <Image
                src={work.image}
                alt={`${work.client} hero`}
                fill
                sizes="(min-width: 1024px) 1200px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority
              />
              {work.link ? (
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-md bg-[color:var(--accent)] text-white px-3 py-1.5 text-xs uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit {work.link.label}
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 10L10 2M10 2H4M10 2v6"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : null}
            </a>

            <div className="mt-12 grid grid-cols-12 gap-6 md:gap-10">
              <div className="col-span-12 md:col-span-4">
                <span className="bracket bracket-muted inline-flex">
                  Overview
                </span>
              </div>
              <div className="col-span-12 md:col-span-8 space-y-10">
                <p className="text-[color:var(--ink-2)] text-base md:text-lg leading-relaxed max-w-2xl">
                  {work.summary}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {work.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border-t border-[color:var(--line-strong)] pt-3"
                    >
                      <div className="font-display text-3xl md:text-4xl tracking-tight text-[color:var(--ink)]">
                        {m.value}
                      </div>
                      <div className="text-xs text-[color:var(--muted)] mt-1 uppercase tracking-[0.08em]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-3">
                  {work.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-[color:var(--ink-2)] text-base leading-relaxed"
                    >
                      <span
                        className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] flex-shrink-0"
                        aria-hidden
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-24 pt-10 border-t border-[color:var(--line)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[color:var(--muted)] hover:text-[color:var(--ink)] transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M10 2L2 10M2 10h6M2 10V4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                All work
              </Link>
              <Link
                href={`/work/${next.slug}`}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[color:var(--ink)] hover:text-[color:var(--accent)] transition-colors"
              >
                Next: {next.client}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 10L10 2M10 2H4M10 2v6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
