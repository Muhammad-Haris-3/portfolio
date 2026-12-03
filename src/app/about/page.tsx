import Link from "next/link";
import Image from "next/image";
import { education, specializationCertificates } from "@/content/portfolio";
import { dashboards } from "@/content/dashboards";
import { cases, principles, skills } from "@/content/site";
import { Reveal } from "../components/Reveal";
import { CountUp } from "../components/CountUp";

export const metadata = { title: "About · Muhammad Haris" };

export default function AboutPage() {
  const pro = specializationCertificates.filter((c) => c.group === "professional");
  const other = specializationCertificates.filter((c) => c.group !== "professional");
  const facts = [
    { value: String(cases.length), label: "In-depth case studies" },
    { value: String(dashboards.length), label: "Power BI dashboards" },
    { value: String(pro.length), label: "Google professional certificates" },
    { value: "2026", label: "BS Computer Science" },
  ];

  return (
    <div className="pb-8">
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="glow pointer-events-none absolute -top-24 right-0 -z-10 h-[460px] w-[min(560px,100%)] rounded-full bg-[radial-gradient(circle,rgba(255,122,89,0.2)_0%,transparent_70%)]" />
        <div className="wrap screen py-6 sm:py-8"><div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-14">
          <div className="rise order-2 flex flex-col gap-4 sm:gap-5 md:order-1">
            <p className="text-[15px] text-muted">About</p>
            <h1 className="display font-display font-bold">
              A data analyst who checks the answer before trusting it.
            </h1>
            <p className="max-w-2xl text-base text-muted sm:text-lg">
              I am Muhammad Haris, a Computer Science graduate from Multan. I like questions where the obvious answer might be wrong, so I fix my rules before I look at the data and publish the result whichever way it falls. I am looking for my first full-time data analyst role.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/contact" className="lift rounded-full bg-accent px-6 py-3.5 font-semibold text-on-accent">Get in touch</Link>
              <a href="/cv.pdf" target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3.5 font-semibold transition-colors hover:border-ink">Download CV</a>
            </div>
          </div>
          <Image src="/Profile_Picture.png" alt="Muhammad Haris" width={480} height={480} priority className="rise order-1 mx-auto aspect-square w-[min(112px,30vw)] rounded-full object-cover object-top ring-2 ring-accent/60 md:order-2 md:w-[min(340px,calc(100svh-var(--nav-h)-120px))]" style={{ animationDelay: "150ms" }} />
        </div></div>
      </section>

      <div className="wrap">
        <Reveal>
          <div className="my-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-bg p-6">
                <div className="font-display text-[clamp(30px,4vw,44px)] font-bold text-accent"><CountUp value={f.value} /></div>
                <div className="text-[15px] text-muted">{f.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Block title="How I work">
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-card p-7">
                  <h3 className="mb-3 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Block>

        <Block title="Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 60}>
                <div className="h-full rounded-2xl border border-line p-6">
                  <h3 className="mb-4 font-semibold">{s.group}</h3>
                  <ul className="flex flex-col gap-2.5 text-[15px] text-muted">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Block>

        <Block title="Education">
          <div className="grid gap-5 md:grid-cols-2">
            {education.slice(0, 2).map((e) => (
              <div key={e.school} className="rounded-2xl bg-card p-7">
                <div className="mb-1 text-[15px] text-muted">{e.period}</div>
                <div className="font-display text-2xl font-semibold">{e.degree}</div>
                <div className="mt-1 text-muted">{e.school}</div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Professional certificates">
          <div className="grid gap-5 md:grid-cols-3">
            {pro.map((c) => (
              <div key={c.name} className="flex flex-col gap-4 rounded-2xl border border-line p-7">
                <div className="text-sm font-semibold text-accent">{c.issuer}</div>
                <div className="font-display text-xl font-semibold leading-snug">{c.name}</div>
                <p className="text-[15px] text-muted">{c.summary}</p>
                <details className="group mt-auto">
                  <summary className="cursor-pointer list-none text-[15px] font-semibold">
                    {c.courses.length} courses <span className="inline-block transition-transform group-open:rotate-90">›</span>
                  </summary>
                  <ul className="mt-3 flex flex-col gap-1.5 text-[14px] text-muted">
                    {c.courses.map((k) => <li key={k.name}><a href={k.href} target="_blank" rel="noreferrer" className="hover:text-accent">{k.name} ↗</a></li>)}
                  </ul>
                </details>
                <a href={c.href} target="_blank" rel="noreferrer" className="text-[15px] font-semibold hover:text-accent">View credential ↗</a>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Other certifications">
          <div className="border-t border-line">
            {other.map((c) => (
              <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-2 py-5 transition-all hover:bg-card hover:pl-5">
                <span className="font-semibold">{c.name}</span>
                <span className="text-[15px] text-muted">{c.issuer} ↗</span>
              </a>
            ))}
          </div>
        </Block>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-12">
      <Reveal>
        <h2 className="mb-7 font-display text-[clamp(28px,3.5vw,40px)] font-bold tracking-tight">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
