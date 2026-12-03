"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";

const links = [{ label: "Home", href: "/" }, ...nav];

export function Nav() {
  const path = usePathname();
  // Menus remember the page they were opened on, so they close themselves when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [sheetOn, setSheetOn] = useState<string | null>(null);
  const open = openOn === path;
  const sheet = sheetOn === path;
  const setOpen = (v: boolean) => setOpenOn(v ? path : null);
  const setSheet = (v: boolean) => setSheetOn(v ? path : null);

  // Phones: the header hides while scrolling down and returns on any scroll up;
  // the floating buttons appear once the first screen has been scrolled past.
  const [hidden, setHidden] = useState(false);
  const [showFab, setShowFab] = useState(false);
  // Android Chrome hides its address bar during a fast scroll, and for a moment fixed elements are
  // drawn in one place but hit-tested in another. Placing them from the visual viewport keeps the
  // spot you see and the spot you tap the same.
  const [vv, setVv] = useState<{ top: number; height: number } | null>(null);
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      if (Math.abs(dy) > 4) setHidden(dy > 0 && y > 80);
      // Show after 40% of a screen, hide only near the very top, so the buttons never flicker mid-tap.
      setShowFab((was) => (was ? y > window.innerHeight * 0.15 : y > window.innerHeight * 0.4));
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const v = window.visualViewport;
    if (!v) return;
    const update = () => setVv({ top: v.offsetTop, height: v.height });
    update();
    v.addEventListener("resize", update);
    v.addEventListener("scroll", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      v.removeEventListener("resize", update);
      v.removeEventListener("scroll", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  // While the bottom menu is open, the page behind it does not scroll.
  useEffect(() => {
    if (!sheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheet]);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  // Clicking the page you are already on takes you back to its top, every time.
  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    setSheet(false);
    if (path === href) {
      e.preventDefault();
      toTop();
    }
  };
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <header className={`sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur transition-transform duration-300 md:bg-bg/90 ${hidden && !open ? "max-md:-translate-y-full" : ""}`}>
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
            <Burger open={open} />
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" className="fade-in absolute inset-x-0 top-full border-y border-line bg-bg shadow-2xl md:hidden">
            <MenuList go={go} active={active} />
          </div>
        )}
      </header>

      {/* Phones only: back to top and a menu that opens from the bottom, within thumb reach. */}
      <div aria-hidden={!showFab || sheet} style={vv ? { top: vv.top + vv.height - 124, bottom: "auto" } : undefined}
        className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col gap-3 transition-all duration-300 md:hidden ${showFab && !sheet ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
        <button type="button" onClick={toTop} aria-label="Back to top" tabIndex={showFab ? 0 : -1}
          className="flex h-12 w-12 touch-manipulation items-center justify-center rounded-full border border-line bg-card text-ink shadow-lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
        <button type="button" onClick={() => setSheet(true)} aria-label="Open menu" aria-expanded={sheet} tabIndex={showFab ? 0 : -1}
          className="flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-accent text-on-accent shadow-lg">
          <Burger open={false} dark />
        </button>
      </div>

      {sheet && (
        <div className="fixed inset-0 z-[60] md:hidden" style={vv ? { top: vv.top, height: vv.height, bottom: "auto" } : undefined} role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" onClick={() => setSheet(false)} className="fade-in absolute inset-0 bg-black/60" />
          <div className="sheet-up absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] shadow-2xl">
            <div className="wrap flex items-center justify-between pt-5">
              <span className="text-[15px] text-muted">Go to</span>
              <button type="button" onClick={() => setSheet(false)} className="rounded-full border border-line px-4 py-2 text-[15px] font-semibold">Close</button>
            </div>
            <MenuList go={go} active={active} />
          </div>
        </div>
      )}
    </>
  );
}

function MenuList({ go, active }: { go: (href: string) => (e: React.MouseEvent) => void; active: (href: string) => boolean }) {
  return (
    <ul className="wrap flex flex-col py-3">
      {links.map((n) => (
        <li key={n.href}>
          <Link href={n.href} onClick={go(n.href)} aria-current={active(n.href) ? "page" : undefined}
            className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold ${active(n.href) ? "text-accent" : ""}`}>
            {n.label} <span className="text-muted">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Burger({ open, dark = false }: { open: boolean; dark?: boolean }) {
  const bar = dark ? "bg-on-accent" : "bg-ink";
  return (
    <span className="relative block h-3.5 w-5">
      <span className={`absolute left-0 h-0.5 w-5 rounded ${bar} transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
      <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded ${bar} transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
      <span className={`absolute left-0 h-0.5 w-5 rounded ${bar} transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
    </span>
  );
}
