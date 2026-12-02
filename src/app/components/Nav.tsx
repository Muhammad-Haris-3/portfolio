import Link from "next/link";
import { nav } from "@/content/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
        <Link href="/" className="font-display text-lg font-bold">
          Muhammad Haris
        </Link>
        <div className="flex items-center gap-5 text-[15px] text-muted sm:gap-7">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-ink">
              {n.label}
            </Link>
          ))}
          <Link href="/#contact" className="rounded-full border border-ink/70 px-4 py-2 font-semibold text-ink transition-colors hover:bg-ink hover:text-bg">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
