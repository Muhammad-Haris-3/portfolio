import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { allWork as cases } from "@/content/site";
import { CountUp } from "../../components/CountUp";
import { Reveal } from "../../components/Reveal";
import { Details } from "../../components/Details";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  return { title: c ? `${c.name} · Muhammad Haris` : "Case study" };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = cases.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = cases[i];
  const next = cases[(i + 1) % cases.length];

  return (
    <article className="wrap">
      <section className="screen py-8">
      <Link href="/work" className="inline-block self-start text-[15px] text-muted transition-colors hover:text-ink">← All work</Link>

      <header className="rise flex max-w-4xl flex-col gap-5 py-8">
        <p className="text-[15px] text-muted">{c.kicker}</p>
        <h1 className="display font-display font-bold">{c.name}</h1>
        <p className="max-w-3xl text-xl">{c.intro}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {c.links.map((l, k) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
              className={k === 0 ? "lift rounded-full bg-accent px-5 py-3 font-semibold text-on-accent" : "rounded-full border border-line px-5 py-3 font-semibold transition-colors hover:border-ink"}>
              {l.label}
            </a>
          ))}
        </div>
      </header>

      {c.facts && (
      <div className="hidden grid-cols-2 md:grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {c.facts.map((f) => (
          <div key={f.label} className="bg-bg p-5">
            <div className="font-display text-[clamp(26px,3.4vw,36px)] font-bold text-accent"><CountUp value={f.value} /></div>
            <div className="text-sm text-muted">{f.label}</div>
          </div>
        ))}
      </div>
      )}

      </section>

      {/* On phones the figures come after the opening screen, so nothing is cut off. */}
      {c.facts && (
      <div className="mb-2 grid grid-cols-2 md:hidden gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {c.facts.map((f) => (
          <div key={f.label} className="bg-bg p-5">
            <div className="font-display text-[clamp(26px,3.4vw,36px)] font-bold text-accent"><CountUp value={f.value} /></div>
            <div className="text-sm text-muted">{f.label}</div>
          </div>
        ))}
      </div>
      )}

      {c.image && (
        <Reveal>
          <Image src={c.image} alt={`${c.name} Power BI dashboard`} width={1800} height={1012} className="mt-10 w-full rounded-2xl border border-line" />
        </Reveal>
      )}

      <Section title="The question"><p className="text-lg">{c.question}</p></Section>
      <Section title="Approach">
        {c.approach.map((a) => <p key={a}>{a}</p>)}
        {c.details && <Details label={c.details.label} items={c.details.items} />}
      </Section>
      <Section title="Finding"><p className="text-lg">{c.result}</p></Section>
      <Section title="What it does not claim"><p className="text-muted">{c.limits}</p></Section>

      <Link href={`/work/${next.slug}`} className="group mt-6 flex items-center justify-between gap-4 border-t border-line py-10">
        <span className="text-[15px] text-muted">Next case study</span>
        <span className="font-display text-3xl font-semibold">{next.name} <span className="inline-block transition-transform group-hover:translate-x-1.5">→</span></span>
      </Link>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-b border-line py-12 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <div className="flex max-w-2xl flex-col gap-3.5 text-[17px]">{children}</div>
      </section>
    </Reveal>
  );
}
