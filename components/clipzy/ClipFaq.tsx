"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What kind of roles are you looking for?",
    a: "Senior brand, product, and marketing leadership, in-house or fractional. I'm strongest where brand and growth need to be owned together rather than split across teams.",
  },
  {
    q: "Do you take freelance or consulting work?",
    a: "Yes, selectively. Scoped project builds (sites, funnels, AI marketing systems, audits) and recurring fractional engagements both work, depending on the team and the problem.",
  },
  {
    q: "What's the 'builder' part you keep mentioning?",
    a: "I build my own sites and scrapers, write SQL when I need data, prompt-engineer my way through analysis, and ship production work with AI-native tooling. Brand direction and the technical execution come from the same person.",
  },
  {
    q: "Where are you based, and do you work remotely?",
    a: "Lehi, Utah. I work remotely with teams anywhere and am comfortable leading distributed marketing functions.",
  },
  {
    q: "How quickly can you start?",
    a: "Available now for 2026. The fastest way to start is email, but a 15 minute intro call is usually more useful for both of us.",
  },
];

export default function ClipFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="clip-sec-tight px-4">
      <div className="mx-auto max-w-[820px]">
        <div className="mb-11 text-center">
          <span className="clip-eyebrow">FAQ</span>
          <h2 className="clip-display mx-auto mt-4 max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)]">
            Everything you <span className="clip-serif">need to know</span>
          </h2>
        </div>

        <div className="clip-rule-list clip-rule-close flex flex-col">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left"
                >
                  <span className="clip-display text-lg md:text-xl">{f.q}</span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[color:var(--clip-line-strong)] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 1.5v9M1.5 6h9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[68ch] pb-7 pr-12 text-[15px] leading-relaxed text-[color:var(--clip-ink-2)]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
