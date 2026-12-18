import { notFound } from "next/navigation";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import { showOffTheClock } from "@/content/site";
import { Library } from "./Library";

const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "600"] });

export const metadata = { title: "Poetry · Muhammad Haris", robots: { index: false } };

export default function Poetry() {
  if (!showOffTheClock) notFound();

  return (
    <div className="wrap pb-16">
      <header className="rise flex max-w-3xl flex-col gap-4 py-14">
        <h1 className="font-display text-[clamp(40px,6vw,64px)] font-bold leading-[1.02] tracking-[-0.03em]">Poetry I keep</h1>
        <p className="text-lg">Ghazals and shers I return to, collected over the years. Search in Urdu or Roman, spelled any way you like, or browse by topic, poet or radeef.</p>
      </header>
      <Library urdu={nastaliq.className} />
    </div>
  );
}
