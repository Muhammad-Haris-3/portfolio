"use client";

import { useState } from "react";
import { ghazals, fold, type Ghazal } from "@/content/poetry";

const haystack = (g: Ghazal) => fold([g.poet, g.poetUr, g.radeef, g.radeefUr, ...g.urdu, ...g.roman].join(" "));
const index = ghazals.map((g) => ({ g, hay: haystack(g) }));
const poets = [...new Set(ghazals.map((g) => g.poet))];

export function Library({ urdu }: { urdu: string }) {
  const [q, setQ] = useState("");
  const [poet, setPoet] = useState("");
  const needle = fold(q);
  const shown = index.filter(({ g, hay }) => (!poet || g.poet === poet) && hay.includes(needle)).map((x) => x.g);

  return (
    <div className="flex flex-col gap-6">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="jaey ga, جائے گا, Faraz…"
        aria-label="Search poetry"
        className="w-full max-w-xl rounded-xl border border-line bg-card px-4 py-3 text-[17px] outline-none focus:border-accent"
      />

      <div className="flex flex-wrap gap-2">
        {["", ...poets].map((p) => (
          <button
            key={p || "all"}
            onClick={() => setPoet(p)}
            aria-pressed={poet === p}
            className={`rounded-full border px-4 py-1.5 text-sm ${poet === p ? "border-accent text-accent" : "border-line text-muted"}`}
          >
            {p || "All poets"}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted">{shown.length} of {ghazals.length} ghazals</p>

      <div className="flex flex-col gap-4">
        {shown.map((g) => (
          <details key={g.roman[0]} className="group rounded-2xl bg-card p-6">
            <summary className="flex cursor-pointer list-none flex-col gap-3">
              <Sher urdu={urdu} lines={g.urdu.slice(0, 2)} roman={g.roman.slice(0, 2)} />
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                <span className="font-semibold text-accent">{g.poet}</span>
                <span>radeef: {g.radeef} <span className={urdu}>({g.radeefUr})</span></span>
                <span>qafia: {g.qafia}</span>
                <span className="ml-auto group-open:hidden">Read full ghazal ↓</span>
              </span>
            </summary>

            <div className="mt-6 flex flex-col gap-6 border-t border-line pt-6">
              {g.urdu.slice(2).map((_, i) =>
                i % 2 ? null : <Sher key={i} urdu={urdu} lines={g.urdu.slice(i + 2, i + 4)} roman={g.roman.slice(i + 2, i + 4)} />
              )}
              <p className="text-sm text-muted">
                {g.poet} · Courtesy:{" "}
                <a href={g.source.href} target="_blank" rel="noreferrer" className="underline hover:text-accent">{g.source.label}</a>
              </p>
            </div>
          </details>
        ))}
        {!shown.length && <p className="text-muted">Nothing matches. Try another spelling or fewer words.</p>}
      </div>
    </div>
  );
}

function Sher({ urdu, lines, roman }: { urdu: string; lines: string[]; roman: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div lang="ur" dir="rtl" className={`${urdu} text-right text-[22px] leading-[2.3] md:text-[26px]`}>
        {lines.map((l) => <p key={l}>{l}</p>)}
      </div>
      <div className="text-right text-sm italic text-muted">
        {roman.map((l) => <p key={l}>{l}</p>)}
      </div>
    </div>
  );
}
