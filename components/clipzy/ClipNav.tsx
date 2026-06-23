"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
];

export default function ClipNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 md:px-5 ${
          scrolled
            ? "border border-[color:var(--clip-line)] bg-[color:var(--clip-bg-2)]/85 shadow-[0_10px_30px_-20px_rgba(22,20,15,0.4)] backdrop-blur-md"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a
          href="/#top"
          className="flex items-center gap-2.5 text-[color:var(--clip-ink)]"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[color:var(--clip-accent)] text-sm font-extrabold text-white">
            C
          </span>
          <span className="clip-display text-lg tracking-tight">
            Chris Cook
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[color:var(--clip-ink-2)] md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-[color:var(--clip-ink)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="/#contact" className="clip-btn clip-btn-dark text-sm">
          Get in touch
          <Arrow />
        </a>
      </div>
    </header>
  );
}

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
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
