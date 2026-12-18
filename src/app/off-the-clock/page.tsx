import { notFound } from "next/navigation";
import { apps, showOffTheClock } from "@/content/site";
import { Reveal } from "../components/Reveal";

export const metadata = { title: "Off the clock · Muhammad Haris", robots: { index: false } };

// Built but hidden: flip showOffTheClock in src/content/site.ts to publish it.
export default function OffTheClock() {
  if (!showOffTheClock) notFound();

  return (
    <div className="wrap pb-16">
      <header className="rise flex max-w-3xl flex-col gap-4 py-14">
        <h1 className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">Off the clock</h1>
        <p className="text-lg">The parts of me that are not on the CV: how I practise, how I plan my days, the questions I keep thinking about, and the apps I build for myself.</p>
      </header>

      <Row title="Typing">
        <div className="flex flex-wrap items-end gap-10">
          <Stat big="107" small="words per minute, best 60-second test" />
          <Stat big="98%" small="accuracy on that test" />
          <p className="max-w-sm text-muted">Practised on Monkeytype in short daily sessions and logged like any other work, so progress is measured rather than remembered.</p>
        </div>
      </Row>

      <Row title="How I run my days">
        <p>Every work session starts with a written plan and an estimate, and ends with a log: start and end time from the clock, what got done, what did not, and why.</p>
        <p>Each week I compare plan against actual. The habit came from my projects: write down what you expect before you see the result.</p>
      </Row>

      <Row title="Poetry I keep">
        <p>A small library of Urdu ghazals I return to, searchable in Urdu or Roman, by poet or radeef.</p>
        <a href="/off-the-clock/poetry" className="font-semibold text-accent hover:underline">Open the library →</a>
      </Row>

      <Row title="Ideas I keep thinking about">
        <p className="text-muted">Coming soon.</p>
      </Row>

      <Reveal>
        <section className="py-12">
          <h2 className="mb-6 font-display text-2xl font-semibold">Apps I build</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {apps.map((a) => {
              const body = (
                <>
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl font-semibold">{a.name}</span>
                    <span className="text-sm text-muted">{a.state}</span>
                  </span>
                  <span>{a.what}</span>
                  <span className="text-sm text-muted">{a.stack}</span>
                </>
              );
              return a.href ? (
                <a key={a.name} href={a.href} target="_blank" rel="noreferrer" className="lift flex flex-col gap-2 rounded-2xl bg-card p-6">{body}</a>
              ) : (
                <div key={a.name} className="flex flex-col gap-2 rounded-2xl bg-card p-6">{body}</div>
              );
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-line py-12 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <div className="flex max-w-2xl flex-col gap-3.5 text-[17px]">{children}</div>
      </section>
    </Reveal>
  );
}

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div>
      <div className="font-display text-6xl font-bold leading-none text-accent">{big}</div>
      <div className="mt-1 text-sm text-muted">{small}</div>
    </div>
  );
}
