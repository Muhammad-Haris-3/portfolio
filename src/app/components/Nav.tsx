"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

export function Nav() {
  const path = usePathname();
  // Clicking the page you are already on takes you back to its top, every time.
  const toTop = (href: string) => (e: React.MouseEvent) => {
    if (path === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
        <Link href="/" onClick={toTop("/")} className="font-display text-lg font-bold">
          Muhammad Haris
        </Link>
        <div className="flex items-center gap-5 text-[15px] text-muted sm:gap-7">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={toTop(n.href)} aria-current={path === n.href ? "page" : undefined}
              className={`transition-colors hover:text-ink ${path.startsWith(n.href) ? "text-ink" : ""}`}>
              {n.label}
            </Link>
          ))}
          {/* The contact block is the footer of every page, so a plain anchor works on every click. */}
          <a href="#contact" className="rounded-full border border-ink/70 px-4 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-bg">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
