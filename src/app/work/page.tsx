import Link from "next/link";
import { projects } from "@/content/portfolio";
import { cases, appNames } from "@/content/site";
import { Reveal } from "../components/Reveal";

export const metadata = { title: "Work · Muhammad Haris" };

export default function WorkPage() {
  const caseNames = new Set(cases.map((c) => c.name));
  const rest = projects.filter((p) => !caseNames.has(p.name) && !appNames.includes(p.name));

  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
      <header className="rise flex max-w-3xl flex-col gap-4 py-14">
        <h1 className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">Work</h1>
        <p className="text-lg text-muted">Five case studies first, then everything else. Most projects fix their rules before the data arrives, and several publish a null result.</p>
      </header>

      <h2 className="mb-4 font-display text-2xl font-semibold">Case studies</h2>
      <div className="mb-14 border-t border-line">
        {cases.map((c) => (
          <Link key={c.slug} href={`/work/${c.slug}`} className="group grid gap-2 border-b border-line px-2 py-6 transition-all hover:bg-card hover:pl-5 md:grid-cols-[200px_minmax(0,1fr)_40px] md:items-baseline md:gap-6">
            <span className="font-display text-xl font-semibold">{c.name}</span>
            <span>{c.finding}</span>
            <span className="hidden text-right transition-transform group-hover:translate-x-1 md:block">→</span>
          </Link>
        ))}
      </div>

      <h2 className="mb-4 font-display text-2xl font-semibold">More projects</h2>
      <div className="border-t border-line">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={(i % 6) * 40}>
            <a href={p.href} target="_blank" rel="noreferrer" className="group grid gap-2 border-b border-line px-2 py-6 transition-all hover:bg-card hover:pl-5 md:grid-cols-[200px_minmax(0,1fr)_200px] md:items-baseline md:gap-6">
              <span className="font-display text-xl font-semibold">{p.name}</span>
              <span className="line-clamp-2 text-muted group-hover:line-clamp-none">{p.summary}</span>
              <span className="text-sm text-muted md:text-right">{p.tags.slice(0, 2).join(" · ")} ↗</span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
