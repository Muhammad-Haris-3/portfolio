import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dashboards } from "@/content/dashboards";
import { TallyExplore, SawtoothExplore } from "../../components/Explore";

const find = (slug: string) => dashboards.find((d) => d.name.toLowerCase() === slug);

export function generateStaticParams() {
  return dashboards.map((d) => ({ slug: d.name.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = find((await params).slug);
  return { title: d ? `${d.name} dashboard · Muhammad Haris` : "Dashboard" };
}

export default async function DashboardPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = find((await params).slug);
  if (!d) notFound();

  return (
    <article className="wrap pb-16">
      <section className="screen py-8">
        <Link href="/dashboards" className="mb-6 inline-block self-start text-[15px] text-muted transition-colors hover:text-ink">← All dashboards</Link>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <header className="rise flex flex-col gap-4">
            <p className="text-[15px] text-muted">{d.tags.join(" · ")}</p>
            <h1 className="font-display text-[clamp(30px,min(3.4vw,7svh),56px)] font-bold leading-[1.05] tracking-[-0.03em]">{d.title}</h1>
            <p className="text-lg text-muted">{d.insight}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={d.pbix} className="lift rounded-full bg-accent px-5 py-3 font-semibold text-on-accent">Download .pbix</a>
              <a href={d.code} target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 font-semibold transition-colors hover:border-ink">Code</a>
              {d.project && (
                <a href={d.project} target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 font-semibold transition-colors hover:border-ink">Project</a>
              )}
            </div>
          </header>
          <a href={d.images[0].src} target="_blank" rel="noreferrer" title="Open full size" className="rise max-md:hidden" style={{ animationDelay: "150ms" }}>
            <Image src={d.images[0].src} alt={d.images[0].alt} width={1800} height={1012} priority className="max-h-[calc(100svh-var(--nav-h)-120px)] w-full rounded-2xl border border-line object-contain" />
          </a>
        </div>
      </section>

      <a href={d.images[0].src} target="_blank" rel="noreferrer" title="Open full size" className="mb-8 block md:hidden">
        <Image src={d.images[0].src} alt={d.images[0].alt} width={1800} height={1012} className="w-full rounded-2xl border border-line" />
      </a>

      {d.images.slice(1).map((img) => (
        <a key={img.src} href={img.src} target="_blank" rel="noreferrer" title="Open full size" className="mb-8 block">
          <Image src={img.src} alt={img.alt} width={1800} height={1012} className="w-full rounded-2xl border border-line" />
        </a>
      ))}

      {d.explore && (
        <section className="mt-12 rounded-2xl border border-line bg-card p-5 sm:p-7">
          <h2 className="mb-5 font-display text-2xl font-semibold">Explore it live</h2>
          {d.explore === "tally" ? <TallyExplore /> : <SawtoothExplore />}
        </section>
      )}
    </article>
  );
}
