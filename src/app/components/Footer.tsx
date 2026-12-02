import Link from "next/link";
import { contact } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-[clamp(30px,4.5vw,48px)] font-bold leading-[1.05] tracking-tight">Hiring a data analyst?</h2>
          <Link href="/contact" className="lift self-start rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">Get in touch</Link>
        </div>
        <div className="flex flex-wrap gap-5 font-semibold">
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">GitHub</a>
          <a href="/cv.pdf" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">CV</a>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-muted sm:px-8">Muhammad Haris · {contact.location} · 2026</p>
    </footer>
  );
}
