"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { works, WORK_TYPES } from "@/lib/works";

export default function ClipWorks() {
  const [activeType, setActiveType] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return works.filter((w) => {
      const matchesType = activeType === "All" || w.types.includes(activeType as never);
      if (!matchesType) return false;
      if (!q) return true;
      const haystack = [
        w.client,
        w.role,
        w.category,
        w.headline,
        w.summary,
        ...w.types,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeType, query]);

  const filters = ["All", ...WORK_TYPES];

  return (
    <section id="work" className="clip-sec-wide px-4">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-11 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="clip-eyebrow">Work</span>
            <h2 className="clip-display mt-4 max-w-[13ch] text-[clamp(2rem,5vw,3.5rem)]">
              Recent work for{" "}
              <span className="clip-serif">brands &amp; creators</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
            Fifteen years of brand launches, rebuilds, and stories that scaled.
            Filter by type or search, then open any project for the full case
            study.
          </p>
        </div>

        {/* Filter + search controls */}
        <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((t) => {
              const active = activeType === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveType(t)}
                  aria-pressed={active}
                  className={
                    "rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors " +
                    (active
                      ? "border-[color:var(--clip-ink)] bg-[color:var(--clip-ink)] text-white"
                      : "border-[color:var(--clip-line)] bg-[color:var(--clip-bg-2)] text-[color:var(--clip-ink-2)] hover:border-[color:var(--clip-ink)]")
                  }
                >
                  {t}
                </button>
              );
            })}
          </div>

          <label className="relative w-full lg:w-64">
            <span className="sr-only">Search work</span>
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--clip-muted)]"
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M11 11l3 3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search work…"
              className="w-full rounded-full border border-[color:var(--clip-line)] bg-[color:var(--clip-bg-2)] py-2.5 pl-10 pr-4 text-sm text-[color:var(--clip-ink)] placeholder:text-[color:var(--clip-muted)] focus:border-[color:var(--clip-ink)] focus:outline-none"
            />
          </label>
        </div>

        <p className="mb-6 text-xs uppercase tracking-[0.12em] text-[color:var(--clip-muted)]">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          {activeType !== "All" ? ` · ${activeType}` : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="clip-card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="clip-display text-xl">No matching work</p>
            <p className="max-w-sm text-sm text-[color:var(--clip-ink-2)]">
              Try a different type or clear the search.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveType("All");
                setQuery("");
              }}
              className="clip-btn clip-btn-outline mt-2 !py-2 text-sm"
            >
              Reset filters
            </button>
          </div>
        ) : (
          /* Two tiers, not seventeen equals. The lead work carries double the
             column span and a wider crop; the rest sit at a tighter density so
             the grid reads as a ranked shelf instead of a wall. */
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
            {filtered.map((w, i) => {
              const lead = i < 2;
              return (
                <Link
                  key={w.slug}
                  href={`/work/${w.slug}`}
                  className={`group block ${
                    lead ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden rounded-[18px] border border-[color:var(--clip-line)] ${
                      lead ? "aspect-[16/10]" : "aspect-[16/11]"
                    }`}
                  >
                    <Image
                      src={w.image}
                      alt={`${w.client} preview`}
                      fill
                      sizes={
                        lead
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      }
                      className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
                    />
                    <span className="clip-btn clip-btn-dark absolute right-4 top-4 translate-y-1 !px-3 !py-2 text-xs opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View case study
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="pt-5">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-semibold tabular-nums text-[color:var(--clip-muted)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--clip-accent)]">
                        {w.category}
                      </span>
                    </div>
                    <h3
                      className={`clip-display mt-2.5 ${
                        lead ? "text-2xl md:text-3xl" : "text-xl"
                      }`}
                    >
                      {w.client}
                    </h3>
                    <p
                      className={`mt-2 max-w-[52ch] text-sm leading-snug text-[color:var(--clip-ink-2)] ${
                        lead ? "line-clamp-3" : "line-clamp-2"
                      }`}
                    >
                      {w.headline}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {w.types.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[color:var(--clip-line)] px-2.5 py-0.5 text-[11px] font-medium text-[color:var(--clip-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-x-2.5 text-xs text-[color:var(--clip-muted)]">
                      <span>{w.role}</span>
                      <span aria-hidden>·</span>
                      <span>{w.period}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
