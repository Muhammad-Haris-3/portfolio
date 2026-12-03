"use client";

import { useState } from "react";

// A "show more" toggle: the detail stays hidden until the reader asks for it.
export function Details({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="self-start rounded-full border border-line px-5 py-2.5 text-[15px] font-semibold transition-colors hover:border-ink"
      >
        {open ? `Hide ${label}` : `Show ${label}`}
      </button>
      {open && (
        <ul className="rise flex flex-col gap-2 rounded-xl bg-card p-5 text-[15px]">
          {items.map((it) => <li key={it}>{it}</li>)}
        </ul>
      )}
    </div>
  );
}
