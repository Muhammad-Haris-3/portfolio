"use client";

import { useEffect, useRef } from "react";

// Fades its children up each time they scroll into view, and resets once they leave.
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        // Show once 12% is on screen; reset only when it has fully left, so edges never flicker.
        if (e.intersectionRatio >= 0.12) el.classList.add("is-in");
        else if (!e.isIntersecting) el.classList.remove("is-in");
      },
      { threshold: [0, 0.12] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
