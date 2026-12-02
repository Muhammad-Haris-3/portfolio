import { emailAddress, gmailComposeUrl, links } from "@/content/portfolio";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-tight">Hiring a data analyst?</h2>
          <a href={gmailComposeUrl()} target="_blank" rel="noreferrer" className="text-lg text-muted transition-colors hover:text-accent">
            {emailAddress}
          </a>
        </div>
        <div className="flex flex-wrap gap-5 font-semibold">
          {links.slice(0, 2).map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
              {l.label}
            </a>
          ))}
          <a href="/cv.pdf" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            CV
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-muted sm:px-8">Muhammad Haris · Multan, Pakistan · 2026</p>
    </footer>
  );
}
