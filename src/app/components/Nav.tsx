"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/content/site";

const links = [{ label: "Home", href: "/" }, ...nav];

export function Nav() {
  const path = usePathname();
  // The phone menu remembers the page it was opened on, so it closes itself when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (v: boolean) => setOpenOn(v ? path : null);

  // Clicking the page you are already on takes you back to its top, every time.
  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (path === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="relative z-40 border-b border-line bg-bg md:sticky md:top-0 md:bg-bg/90 md:backdrop-blur">
      <nav className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" onClick={go("/")} className="font-display text-lg font-bold">
          Muhammad Haris
        </Link>

        <div className="hidden items-center gap-7 text-[15px] text-muted md:flex">
          {links.filter((n) => n.href !== "/contact").map((n) => (
            <Link key={n.href} href={n.href} onClick={go(n.href)} aria-current={active(n.href) ? "page" : undefined}
              className={`transition-colors hover:text-ink ${active(n.href) ? "text-ink" : ""}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={go("/contact")} className="rounded-full border border-ink/70 px-4 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-bg">
            Contact
          </Link>
        </div>

        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden">
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="rise absolute inset-x-0 top-full border-y border-line bg-bg shadow-2xl md:hidden">
          <ul className="wrap flex flex-col py-3">
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={go(n.href)} aria-current={active(n.href) ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold last:border-0 ${active(n.href) ? "text-accent" : ""}`}>
                  {n.label} <span className="text-muted">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
