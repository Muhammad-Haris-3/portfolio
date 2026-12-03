import Link from "next/link";
import Image from "next/image";
import { dashboards } from "@/content/dashboards";
import { Reveal } from "../components/Reveal";

export const metadata = { title: "Power BI dashboards · Muhammad Haris" };

export default function DashboardsPage() {
  return (
    <div className="wrap pb-16">
      <header className="rise flex max-w-3xl flex-col gap-4 py-14 max-md:min-h-[calc(100svh-var(--nav-h))] max-md:justify-center max-md:py-8">
        <h1 className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">Power BI dashboards</h1>
        <p className="text-lg text-muted">{dashboards.length} one-page dashboards, each built from the same data as its project. Open one for the finding and the .pbix download.</p>
      </header>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {dashboards.map((d, i) => (
          <Reveal key={d.name} delay={(i % 3) * 60}>
            <Link href={`/dashboards/${d.name.toLowerCase()}`} className="group lift flex flex-col gap-3">
              <span className="overflow-hidden rounded-xl border border-line">
                <Image src={d.images[0].src} alt={d.images[0].alt} width={900} height={506} className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="font-display text-lg font-semibold">{d.name}</span>
              <span className="-mt-2 text-[15px] text-muted">{d.title}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
