import { contact } from "@/content/site";
import { gmailComposeUrl } from "@/content/portfolio";
import { CopyButton } from "../components/CopyButton";
import { Reveal } from "../components/Reveal";

export const metadata = { title: "Contact · Muhammad Haris" };

const waNumber = contact.phone.replace(/\D/g, "");

export default function ContactPage() {
  const channels = [
    { label: "LinkedIn", value: "muhammad-haris-khokhar", href: contact.linkedin, note: "Best for recruiters and referrals" },
    { label: "WhatsApp or call", value: contact.phone, href: `https://wa.me/${waNumber}`, note: "Based in Multan, PKT (UTC+5)" },
    { label: "GitHub", value: "Muhammad-Haris-3", href: contact.github, note: "Code behind every project" },
    { label: "CV", value: "One-page PDF", href: "/cv.pdf", note: "Updated December 2026" },
  ];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="glow pointer-events-none absolute -top-24 left-0 -z-10 h-[460px] w-[min(560px,100%)] rounded-full bg-[radial-gradient(circle,rgba(255,122,89,0.22)_0%,transparent_70%)] md:left-[25%]" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="rise flex max-w-3xl flex-col gap-6">
            <p className="flex items-center gap-2.5 text-[15px] text-muted">
              <span className="breathe h-2 w-2 rounded-full bg-accent" />
              Open to full-time data analyst roles
            </p>
            <h1 className="font-display text-[clamp(40px,6vw,68px)] font-bold leading-[1.02] tracking-[-0.03em]">Let&apos;s talk about your data.</h1>
            <p className="max-w-2xl text-lg text-muted">
              Hiring, a project question, or a dataset you want a second look at: email is the quickest way to reach me. A line about the role or the problem helps me reply with something useful.
            </p>
          </div>

          <div className="rise mt-12 flex flex-col gap-6 rounded-3xl border border-line bg-card p-7 sm:p-10 md:flex-row md:items-center md:justify-between" style={{ animationDelay: "150ms" }}>
            <div className="min-w-0">
              <div className="mb-2 text-[15px] text-muted">Email</div>
              <div className="break-words font-display text-[clamp(17px,4.6vw,40px)] font-semibold">{contact.email}</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={gmailComposeUrl()} target="_blank" rel="noreferrer" className="lift rounded-full bg-accent px-6 py-3.5 font-semibold text-on-accent">Write an email</a>
              <CopyButton text={contact.email} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 70}>
              <a href={c.href} target="_blank" rel="noreferrer" className="group lift flex h-full flex-col gap-2 rounded-2xl border border-line p-7 transition-colors hover:border-accent">
                <span className="text-[15px] text-muted">{c.label}</span>
                <span className="font-display text-2xl font-semibold">
                  {c.value} <span className="inline-block text-accent transition-transform group-hover:translate-x-1">↗</span>
                </span>
                <span className="text-[15px] text-muted">{c.note}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
