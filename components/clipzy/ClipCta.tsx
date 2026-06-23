export default function ClipCta() {
  return (
    <section id="contact" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="clip-hero-glow relative overflow-hidden rounded-[28px] bg-[color:var(--clip-ink)] px-6 py-20 text-center md:py-28">
          <span className="clip-pill !border-white/15 !bg-white/10 !text-white/80">
            <span className="block h-1.5 w-1.5 rounded-full bg-[color:var(--clip-accent)]" />
            Available, 2026
          </span>

          <h2 className="clip-display mx-auto mt-7 max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] text-white">
            Ready to build a brand that{" "}
            <span className="clip-serif">actually scales?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
            Tell me a little about the brand, the team, or the number you&rsquo;re
            trying to move. I&rsquo;ll write back from topher.a.cook@gmail.com.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:topher.a.cook@gmail.com"
              className="clip-btn clip-btn-accent"
            >
              topher.a.cook@gmail.com
            </a>
            <a
              href="tel:+18019951159"
              className="clip-btn clip-btn-outline !border-white/25 !text-white hover:!border-white"
            >
              801-995-1159
            </a>
            <a
              href="https://linkedin.com/in/christopherallencook"
              target="_blank"
              rel="noreferrer noopener"
              className="clip-btn clip-btn-outline !border-white/25 !text-white hover:!border-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
