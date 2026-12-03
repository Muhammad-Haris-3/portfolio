import Link from "next/link";
import Image from "next/image";
import { cases, showOffTheClock, apps, allWork } from "@/content/site";
import { dashboards } from "@/content/dashboards";
import { Reveal } from "./components/Reveal";

const slug = (s: string) => s.toLowerCase();

export default function Home() {
  const dataProjects = allWork.length;
  return (
    <div className="wrap">
      <section className="screen screen-full relative py-6 sm:py-8">
        <div aria-hidden className="glow pointer-events-none absolute -top-16 left-0 -z-10 h-[420px] w-[min(620px,100%)] rounded-full bg-[radial-gradient(circle,rgba(255,122,89,0.22)_0%,transparent_70%)] md:left-[20%]" />
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-7 lg:gap-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="rise flex items-center gap-4">
              <Image src="/Profile_Picture.png" alt="Muhammad Haris" width={192} height={192} priority className="h-16 w-16 flex-none rounded-full object-cover object-top ring-2 ring-accent/60 sm:h-24 sm:w-24" />
              <div className="flex flex-col gap-1.5 text-[15px] text-muted">
                <p className="font-semibold text-ink">Data analyst · Multan, Pakistan</p>
                <p className="flex items-center gap-2">
                  <span className="breathe h-2 w-2 flex-none rounded-full bg-accent" />
                  Open to full-time roles
                </p>
              </div>
            </div>
            <h1 className="rise display font-display font-bold" style={{ animationDelay: "100ms" }}>
              I test the claim before I chart it.
            </h1>
            <p className="rise max-w-2xl text-base text-muted sm:text-lg" style={{ animationDelay: "200ms" }}>
              I write the analysis down before the data arrives, then grade it against what actually happened, and publish the result either way.
            </p>
            <div className="rise flex flex-wrap gap-3 pt-1" style={{ animationDelay: "300ms" }}>
              <a href="#work" className="lift rounded-full bg-accent px-5 py-3 font-semibold text-on-accent sm:px-6 sm:py-3.5">See selected work</a>
              <a href="/cv.pdf" target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 sm:px-6 sm:py-3.5 font-semibold transition-colors hover:border-ink">Download CV</a>
            </div>
          </div>
          <dl className="rise grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-1" style={{ animationDelay: "250ms" }}>
            {[
              { v: String(dataProjects), l: "Analyst projects" },
              { v: String(dashboards.length), l: "Power BI dashboards" },
              { v: "3", l: "Google professional certificates" },
            ].map((f) => (
              <div key={f.l} className="bg-bg p-4 sm:p-5 lg:px-7 lg:py-6">
                <dt className="font-display text-[clamp(28px,3.6vw,48px)] font-bold leading-none text-accent">{f.v}</dt>
                <dd className="mt-2 text-sm text-muted sm:text-[15px]">{f.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className="py-14">
        <Head title="Selected work" link={{ href: "/work", label: `All ${dataProjects} projects` }} />
        <div className="border-t border-line">
          {cases.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link href={`/work/${c.slug}`} className="group grid gap-2 border-b border-line px-2 py-7 transition-all hover:bg-card hover:pl-5 md:grid-cols-[200px_minmax(0,1fr)_210px] md:items-baseline md:gap-6">
                <span className="font-display text-2xl font-semibold">{c.name}</span>
                <span className="text-[17px]">{c.finding}</span>
                <span className="text-sm text-muted md:text-right">
                  {c.tags} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-12">
        <Head title="Power BI dashboards" link={{ href: "/dashboards", label: `All ${dashboards.length} dashboards` }} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {dashboards.slice(0, 8).map((d, i) => (
            <Reveal key={d.name} delay={(i % 4) * 60}>
              <Link href={`/dashboards/${slug(d.name)}`} className="group lift flex flex-col gap-2.5">
                <span className="overflow-hidden rounded-xl border border-line">
                  <Image src={d.images[0].src} alt={d.images[0].alt} width={600} height={337} className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="text-[15px] font-semibold">{d.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {showOffTheClock && (
        <section className="py-12">
          <Head title="Off the clock" link={{ href: "/off-the-clock", label: "More about me" }} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "Typing", big: "107 wpm", small: "98% accuracy, best 60-second test" },
              { label: "Routine", big: "Every session logged", small: "Plan, start, end, plan vs actual" },
              { label: "Ideas", big: "Philosophy and research", small: "Questions I keep thinking about" },
              { label: "Apps I build", big: apps[0].name, small: apps[0].what },
            ].map((o) => (
              <Link key={o.label} href="/off-the-clock" className="lift flex flex-col gap-2 rounded-2xl bg-card p-5">
                <span className="text-sm font-semibold text-accent">{o.label}</span>
                <span className="font-display text-2xl font-semibold leading-tight">{o.big}</span>
                <span className="text-sm text-muted">{o.small}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Reveal>
        <section className="my-12 flex flex-wrap gap-10 border-t border-line py-12">
          <h2 className="flex-[1_1_220px] font-display text-4xl font-bold tracking-tight">About</h2>
          <div className="flex flex-[2_1_460px] flex-col gap-4">
            <p className="text-lg">
              BS Computer Science from Bahauddin Zakariya University (2026), with three Google professional certificates: Data Analytics, Advanced Data Analytics and Project Management. I work in SQL, Python, Power BI and dbt.
            </p>
            <Link href="/about" className="font-semibold transition-colors hover:text-accent">Education, certifications and skills →</Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function Head({ title, link }: { title: string; link: { href: string; label: string } }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
      <h2 className="font-display text-4xl font-bold tracking-tight">{title}</h2>
      <Link href={link.href} className="text-[15px] text-muted transition-colors hover:text-accent">{link.label} →</Link>
    </div>
  );
}
