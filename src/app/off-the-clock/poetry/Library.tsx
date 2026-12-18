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
  const [script, setScript] = useState<Script>("both");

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
        <Chips value={script} set={(v) => setScript((v || "both") as Script)} options={[["both", "Urdu + Roman"], ["ur", "Urdu"], ["ro", "Roman Urdu"]]} />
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

      <div className="flex flex-col gap-4">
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

function Card({ p, urdu, script, onRadeef, onTopic }: { p: Poem; urdu: string; script: Script; onRadeef: () => void; onTopic: (t: string) => void }) {
  const meta = (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span className="font-semibold text-accent">{p.poet || "Poet not noted"}</span>
      <span>{p.kind === "Ghazal" ? `${p.lines.length / 2} shers` : "Sher"}{p.best && " · ★"}</span>
      {p.radeef && (
        <button onClick={(e) => { e.preventDefault(); onRadeef(); }} className="hover:text-accent">
          radeef: <span className={urdu}>{p.radeef}</span>
        </button>
      )}
      {p.topics.map((t) => (
        <button key={t} onClick={(e) => { e.preventDefault(); onTopic(t); }} className="rounded-full border border-line px-2.5 text-xs hover:text-accent">{t}</button>
      ))}
      {p.kind === "Ghazal" && <Copy text={copyText(script, p.lines, p.roman, p.poet)} label={`Copy all ${p.lines.length / 2} shers`} />}
      {p.link && (
        <a href={p.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-neutral-950 hover:opacity-85">
          {p.link.includes("/couplets/") ? "Read on Rekhta ↗" : "Read full ghazal on Rekhta ↗"}
        </a>
      )}
      {p.link && <span className="text-xs">Courtesy: Rekhta</span>}
    </span>
  );

  if (p.kind === "Sher") {
    return (
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-6">
        <Sher urdu={urdu} script={script} lines={p.lines} roman={p.roman} poet={p.poet} />
        {meta}
      </div>
    );
  }

  return (
    <details className="group rounded-2xl bg-card p-6">
      <summary className="flex cursor-pointer list-none flex-col gap-3">
        <Sher urdu={urdu} script={script} lines={p.lines.slice(0, 2)} roman={p.roman.slice(0, 2)} poet={p.poet} />
        {meta}
        <span className="self-start rounded-full border border-accent px-3.5 py-1 text-xs font-semibold text-accent group-open:hidden">Show all {p.lines.length / 2} shers ↓</span>
      </summary>
      <div className="mt-6 flex flex-col gap-6 border-t border-line pt-6">
        {p.lines.slice(2).map((_, i) =>
          i % 2 ? null : <Sher key={i} urdu={urdu} script={script} lines={p.lines.slice(i + 2, i + 4)} roman={p.roman.slice(i + 2, i + 4)} poet={p.poet} />
        )}
        <p className="text-sm text-muted">
          {p.qafia.length > 1 && <>qafia: <span className={urdu}>{p.qafia.join(" · ")}</span></>}
        </p>
      </div>
    </details>
  );
}

function copyText(script: Script, lines: string[], roman: string[], poet: string) {
  const parts = script === "ro" ? [roman] : script === "ur" ? [lines] : [lines, roman];
  return parts.map((x) => x.join("\n")).join("\n\n") + (poet ? `\n\n— ${poet}` : "");
}

function Copy({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); });
      }}
      className="rounded-full border border-line px-2.5 text-xs text-muted hover:text-accent"
    >
      {done ? "Copied ✓" : label}
    </button>
  );
}

function Sher({ urdu, script, lines, roman, poet }: { urdu: string; script: Script; lines: string[]; roman: string[]; poet: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-end"><Copy text={copyText(script, lines, roman, poet)} label="Copy sher" /></div>
      {script !== "ro" && (
        <div lang="ur" dir="rtl" className={`${urdu} -mt-2 text-right text-[22px] leading-[2] md:text-[26px]`}>
          {lines.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
      {script === "ro" && (
        <div className="font-display text-[20px] leading-relaxed md:text-[22px]">
          {roman.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
      {script === "both" && (
        <div className="text-right text-sm italic text-muted">
          {roman.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      )}
    </div>
  );
}
