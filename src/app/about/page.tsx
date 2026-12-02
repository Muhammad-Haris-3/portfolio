import Image from "next/image";
import { education, specializationCertificates } from "@/content/portfolio";
import { skills } from "@/content/site";
import { Reveal } from "../components/Reveal";

export const metadata = { title: "About · Muhammad Haris" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
      <header className="rise flex flex-col-reverse gap-8 py-14 md:flex-row md:items-center">
        <div className="flex max-w-2xl flex-1 flex-col gap-4">
          <h1 className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">About</h1>
          <p className="text-lg">
            I am a data analyst from Multan with a BS in Computer Science. I like questions where the obvious answer might be wrong, so I write my rules down before I look at the data and publish the result either way.
          </p>
          <p className="text-muted">Looking for my first full-time data role. Happy to talk about any project on this site.</p>
        </div>
        <Image src="/Profile_Picture.png" alt="Muhammad Haris" width={220} height={260} className="h-[220px] w-[190px] rounded-2xl object-cover ring-1 ring-line" />
      </header>

      <Block title="Skills">
        <div className="grid gap-5 sm:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} className="rounded-2xl bg-card p-5">
              <h3 className="mb-3 font-semibold">{s.group}</h3>
              <ul className="flex flex-col gap-1.5 text-[15px] text-muted">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Education">
        <div className="border-t border-line">
          {education.map((e) => (
            <div key={e.school} className="grid gap-1 border-b border-line py-5 md:grid-cols-[minmax(0,1fr)_140px] md:gap-6">
              <div>
                <div className="font-semibold">{e.degree}</div>
                <div className="text-[15px] text-muted">{e.school}</div>
              </div>
              <div className="text-[15px] text-muted md:text-right">{e.period}</div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Professional certificates">
        <CertList items={specializationCertificates.filter((c) => c.group === "professional")} />
      </Block>

      <Block title="Other certifications">
        <CertList items={specializationCertificates.filter((c) => c.group !== "professional")} />
      </Block>
    </div>
  );
}

type Cert = (typeof specializationCertificates)[number];

function CertList({ items }: { items: Cert[] }) {
  return (
    <div className="border-t border-line">
      {items.map((c) => (
        <details key={c.name} className="group border-b border-line py-5">
          <summary className="flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-3">
            <span className="font-semibold">{c.name}</span>
            <span className="text-[15px] text-muted">{c.issuer} <span className="inline-block transition-transform group-open:rotate-90">›</span></span>
          </summary>
          <div className="mt-3 flex flex-col gap-2 text-[15px] text-muted">
            <p>{c.summary}</p>
            {c.courses.length > 1 && (
              <ul className="flex flex-col gap-1">{c.courses.map((k) => <li key={k.name}><a href={k.href} target="_blank" rel="noreferrer" className="hover:text-accent">{k.name} ↗</a></li>)}</ul>
            )}
            <a href={c.href} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent">View credential ↗</a>
          </div>
        </details>
      ))}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="py-10">
        <h2 className="mb-5 font-display text-3xl font-bold tracking-tight">{title}</h2>
        {children}
      </section>
    </Reveal>
  );
}
