"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/content/site";

export function Footer() {
  // The contact page already is the call to action, so it only gets the bottom bar.
  const onContact = usePathname() === "/contact";

  return (
    <footer className="border-t border-line">
      {!onContact && (
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 pb-10 pt-12 sm:px-8">
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.05] tracking-tight">Hiring a data analyst?</h2>
          <Link href="/contact" className="lift rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">Get in touch</Link>
        </div>
      )}
      <div className={onContact ? "" : "border-t border-line"}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-[15px] sm:px-8">
          <p className="text-muted">Muhammad Haris · {contact.location} · 2026</p>
          <div className="flex gap-6 font-semibold">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">GitHub</a>
            <a href="/cv.pdf" target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">CV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
