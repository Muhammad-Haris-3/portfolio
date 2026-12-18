"use client";

import { useState } from "react";
import { poems, topics, topicOf, fold, type Poem } from "@/content/poetry";

const index = poems.map((p) => ({ p, hay: fold([p.poet, p.radeef, ...p.lines, ...p.roman, ...p.topics].join(" ")) }));
const count = (f: (p: Poem) => boolean) => poems.filter(f).length;
const poets = [...new Set(poems.map((p) => p.poet).filter(Boolean))].sort((a, b) => count((p) => p.poet === b) - count((p) => p.poet === a) || a.localeCompare(b));

export function Library({ urdu }: { urdu: string }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const [shelf, setShelf] = useState("");
  const [topic, setTopic] = useState("");
  const [poet, setPoet] = useState("");
  const [script, setScript] = useState<Script>("ur");

  // A topic word ("aaina", "یاد") searches by topic, so every spelling and script is found; anything else matches the text.
  const qTopic = topicOf(q.trim());
  const needle = fold(q);
  const shown = index
    .filter(({ p, hay }) =>
      (!kind || p.kind === kind) &&
      (!shelf || (shelf === "best" ? p.best : p.fav)) &&
      (!topic || p.topics.includes(topic)) &&
      (!poet || p.poet === poet) &&
      (qTopic ? p.topics.includes(qTopic) : hay.includes(needle))
    )
    .map((x) => x.p);
  const clear = () => { setQ(""); setKind(""); setShelf(""); setTopic(""); setPoet(""); };

  return (
    <div className="flex flex-col gap-6">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="yaad, aaina, jaey ga, جائے گا, Faraz…"
        aria-label="Search poetry"
        className="w-full max-w-xl rounded-xl border border-line bg-card px-4 py-3 text-[17px] outline-none focus:border-accent"
      />

      <div className="flex flex-col gap-3">
        <Chips value={script} set={(v) => setScript((v || "ur") as Script)} options={[["ur", "Urdu"], ["ro", "Roman Urdu"], ["both", "Urdu + Roman"]]} />
        <Chips value={kind} set={setKind} options={[["", `All (${poems.length})`], ["Sher", `Single shers (${count((p) => p.kind === "Sher")})`], ["Ghazal", `Several shers (${count((p) => p.kind === "Ghazal")})`]]} />
        <Chips value={shelf} set={setShelf} options={[["", "Everything"], ["best", `★ Best (${count((p) => p.best)})`], ["fav", `♥ Favourites (${count((p) => p.fav)})`]]} />
        <Chips value={topic} set={setTopic} options={[["", "All topics"], ...topics.map((t) => [t, `${t} (${count((p) => p.topics.includes(t))})`] as [string, string])]} />
        <select
          value={poet}
          onChange={(e) => setPoet(e.target.value)}
          aria-label="Filter by poet"
          className="w-fit rounded-full border border-line bg-card px-4 py-1.5 text-sm"
        >
          <option value="">All poets</option>
          {poets.map((p) => <option key={p} value={p}>{p} ({count((x) => x.poet === p)})</option>)}
        </select>
      </div>

      <p className="text-sm text-muted">
        {shown.length} of {poems.length}
        {qTopic && <> · topic “{qTopic}”</>}
        {(q || kind || shelf || topic || poet) && <button onClick={clear} className="ml-3 underline hover:text-accent">Clear filters</button>}
      </p>

      <div className="flex flex-col gap-6">
        {shown.map((p) => <Card key={p.lines[0]} p={p} urdu={urdu} script={script} onRadeef={() => setQ(p.radeef)} onTopic={setTopic} />)}
        {!shown.length && <p className="text-muted">Nothing matches. Try another spelling, a topic, or fewer filters.</p>}
      </div>

      <p className="border-t border-line pt-6 text-sm text-muted">
        Most texts courtesy of <a href="https://www.rekhta.org" target="_blank" rel="noreferrer" className="underline hover:text-accent">Rekhta</a>; each ghazal links to its full page where I have it.
      </p>
    </div>
  );
}

function Chips({ value, set, options }: { value: string; set: (v: string) => void; options: [string, string][] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([v, label]) => (
        <button
          key={v || "all"}
          onClick={() => set(v === value ? "" : v)}
          aria-pressed={value === v}
          className={`rounded-full border px-3.5 py-1 text-sm ${value === v ? "border-accent text-accent" : "border-line text-muted hover:text-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

type Script = "both" | "ur" | "ro";

const icon = "grid size-9 place-items-center rounded-full text-muted transition hover:bg-line/60 hover:text-accent";

function Card({ p, urdu, script, onRadeef, onTopic }: { p: Poem; urdu: string; script: Script; onRadeef: () => void; onTopic: (t: string) => void }) {
  const multi = p.kind === "Ghazal";
  const [open, setOpen] = useState(false);
  const shers = Array.from({ length: p.lines.length / 2 }, (_, i) => i * 2);
  const visible = multi && !open ? [0] : shers;
  const onGhazal = p.link?.includes("/ghazals/");

  return (
    <article className="rounded-2xl border border-line bg-card">
      <header className="flex items-center justify-between gap-4 border-b border-line px-6 py-3 md:px-8">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
          <span className="font-semibold text-accent">{p.poet || "Poet not noted"}</span>
          <span className="shrink-0 text-sm text-muted">
            {multi ? `${shers.length} shers` : "Sher"}
            {p.best && " · ★ Best"}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Copy text={copyText(script, p.lines, p.roman, p.poet)} title={multi ? `Copy all ${shers.length} shers` : "Copy sher"} />
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" title={onGhazal ? "Full ghazal on Rekhta" : "This sher on Rekhta"} aria-label="Open on Rekhta" className={icon}>
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
            </a>
          )}
        </div>
      </header>

      <div className="divide-y divide-line/60 px-4 sm:px-6 md:px-8">
        {visible.map((i) => (
          <Sher key={i} urdu={urdu} script={script} lines={p.lines.slice(i, i + 2)} roman={p.roman.slice(i, i + 2)} poet={p.poet} copy={multi && open} />
        ))}
      </div>

      <footer className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line px-6 py-4 text-sm text-muted md:px-8">
        {multi && (
          <button onClick={() => setOpen(!open)} className="font-semibold text-accent hover:underline">
            {open ? "Show less ↑" : `Show all ${shers.length} shers ↓`}
          </button>
        )}
        {p.link && (
          <a href={p.link} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent hover:underline">
            {onGhazal ? "Read full ghazal on Rekhta ↗" : "Read on Rekhta ↗"}
          </a>
        )}
        <span className="flex flex-wrap items-center gap-2 md:ml-auto">
          {p.radeef && (
            <button onClick={onRadeef} title="Find shers with this radeef" className="rounded-full bg-line/50 px-3 py-0.5 hover:text-accent">
              radeef <span className={`${urdu} ml-1`}>{p.radeef}</span>
            </button>
          )}
          {p.topics.map((t) => (
            <button key={t} onClick={() => onTopic(t)} className="rounded-full bg-line/50 px-3 py-0.5 hover:text-accent">{t}</button>
          ))}
        </span>
      </footer>
    </article>
  );
}

function copyText(script: Script, lines: string[], roman: string[], poet: string) {
  const parts = script === "ro" ? [roman] : script === "ur" ? [lines] : [lines, roman];
  return parts.map((x) => x.join("\n")).join("\n\n") + (poet ? `\n\n— ${poet}` : "");
}

function Copy({ text, title }: { text: string; title: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); })}
      title={done ? "Copied" : title}
      aria-label={title}
      className={icon}
    >
      {done ? (
        <svg viewBox="0 0 24 24" className="size-[18px] text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h9" /></svg>
      )}
    </button>
  );
}

function Sher({ urdu, script, lines, roman, poet, copy }: { urdu: string; script: Script; lines: string[]; roman: string[]; poet: string; copy: boolean }) {
  return (
    <div className="group/sher relative py-8">
      {copy && (
        <div className="absolute left-0 top-6 opacity-60 transition group-hover/sher:opacity-100">
          <Copy text={copyText(script, lines, roman, poet)} title="Copy this sher" />
        </div>
      )}
      {script !== "ro" && (
        <div lang="ur" dir="rtl" className={`${urdu} text-center text-[19px] leading-[2.2] text-ink sm:text-[24px] md:text-[30px]`}>
          {lines.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
      {script === "ro" && (
        <div className="text-center font-display text-[20px] leading-[1.9] text-ink md:text-[24px]">
          {roman.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
      {script === "both" && (
        <div className="mt-4 text-center text-[15px] leading-relaxed text-muted md:text-base">
          {roman.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
    </div>
  );
}
