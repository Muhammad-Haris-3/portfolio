"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Brush,
} from "recharts";
import { Download, Github, ExternalLink, Maximize2, X, MousePointerClick, ChevronDown } from "lucide-react";
import { dashboards, tallyMonths, sawtoothWeekdays, type Dashboard } from "@/content/dashboards";

const tooltipStyle = { backgroundColor: "#000", border: "1px solid #eab308", borderRadius: "8px" };
const tooltipLabelStyle = { color: "#fff" };

const mae = (rows: typeof tallyMonths, key: "ministry" | "rule") =>
  rows.reduce((s, r) => s + Math.abs(r.actual - r[key]), 0) / rows.length;

// Drag the handles under the chart to pick any stretch of months; the two average
// misses are recomputed for exactly that stretch.
function TallyExplore() {
  const [range, setRange] = useState({ start: 0, end: tallyMonths.length - 1 });
  const rows = tallyMonths.slice(range.start, range.end + 1);
  const ministry = mae(rows, "ministry");
  const rule = mae(rows, "rule");

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <Stat label="Months selected" value={`${rows.length}`} sub={`${rows[0].m} → ${rows[rows.length - 1].m}`} />
        <Stat label="Ministry avg miss" value={`${ministry.toFixed(2)} pts`} accent="text-orange-400" />
        <Stat label="Simple rule avg miss" value={`${rule.toFixed(2)} pts`} accent="text-sky-400" />
      </div>
      <div className="h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={tallyMonths} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="m" stroke="#666" tick={{ fontSize: 11 }} minTickGap={30} />
            <YAxis stroke="#666" tick={{ fontSize: 11 }} unit="%" />
            <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} formatter={(v) => `${Number(v).toFixed(2)}%`} />
            <Legend />
            <Line type="monotone" dataKey="actual" name="Actual CPI" stroke="#ffffff" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="ministry" name="Ministry forecast" stroke="#fb923c" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="rule" name="Simple rule" stroke="#38bdf8" strokeWidth={2} dot={false} />
            <Brush
              dataKey="m" height={22} stroke="#eab308" fill="#0a0a0a" travellerWidth={8}
              onChange={(r) => {
                if (r.startIndex !== undefined && r.endIndex !== undefined) setRange({ start: r.startIndex, end: r.endIndex });
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Hint text="Drag the yellow handles to pick any period, for example only 2022–23, when inflation passed 30%." />
    </div>
  );
}

const sawtoothSeries = {
  rn: { label: "Registered nurses", color: "#fb7185" },
  all: { label: "All nurses", color: "#2dd4bf" },
  aides: { label: "Nurse aides", color: "#a78bfa" },
} as const;
type SawtoothKey = keyof typeof sawtoothSeries;

// Pick a staff type; the weekend bars are dimmed and the weekday-to-weekend drop is
// recomputed for that staff type.
function SawtoothExplore() {
  const [key, setKey] = useState<SawtoothKey>("rn");
  const weekday = sawtoothWeekdays.slice(0, 5).reduce((s, d) => s + d[key], 0) / 5;
  const weekend = sawtoothWeekdays.slice(5).reduce((s, d) => s + d[key], 0) / 2;
  const drop = (1 - weekend / weekday) * 100;
  const { label, color } = sawtoothSeries[key];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(sawtoothSeries) as SawtoothKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKey(k)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              k === key ? "bg-yellow-500 text-black border-yellow-500" : "border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10"
            }`}
          >
            {sawtoothSeries[k].label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <Stat label="Weekday avg" value={weekday.toFixed(2)} sub="hours per resident" />
        <Stat label="Weekend avg" value={weekend.toFixed(2)} sub="hours per resident" />
        <Stat label="Weekend drop" value={`${drop.toFixed(0)}%`} accent="text-rose-400" />
      </div>
      <div className="h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={sawtoothWeekdays} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            <XAxis dataKey="day" stroke="#666" tick={{ fontSize: 12 }} />
            <YAxis stroke="#666" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} cursor={{ fill: "rgba(234,179,8,0.06)" }} formatter={(v) => Number(v).toFixed(2)} />
            <Bar dataKey={key} name={`${label} · hours per resident`} radius={[6, 6, 0, 0]}>
              {sawtoothWeekdays.map((d) => (
                <Cell key={d.day} fill={color} fillOpacity={d.day === "Sat" || d.day === "Sun" ? 0.45 : 1} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <Hint text="Switch staff type: the drop is steepest for registered nurses, the most qualified staff." />
    </div>
  );
}

function Stat({ label, value, sub, accent = "text-white" }: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div className="rounded-xl border border-yellow-500/15 bg-black/60 px-2 py-3">
      <div className="text-[11px] uppercase tracking-wider text-gray-500">{label}</div>
      <div className={`text-lg sm:text-xl font-bold mt-1 ${accent}`}>{value}</div>
      {sub && <div className="text-[11px] text-gray-500 mt-0.5">{sub}</div>}
    </div>
  );
}

function Hint({ text }: { text: string }) {
  return (
    <p className="mt-3 flex items-start gap-2 text-xs text-gray-500">
      <MousePointerClick className="w-4 h-4 text-yellow-500/70 shrink-0" /> {text}
    </p>
  );
}

function Lightbox({ image, onClose }: { image: Dashboard["images"][number]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
    >
      <button type="button" aria-label="Close" onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/10 cursor-pointer">
        <X className="w-5 h-5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} className="max-h-full max-w-full rounded-lg shadow-2xl shadow-yellow-500/10" />
    </div>
  );
}

function DashboardCard({ d, onZoom }: { d: Dashboard; onZoom: (img: Dashboard["images"][number]) => void }) {
  const [page, setPage] = useState(0);
  const [exploring, setExploring] = useState(false);
  const image = d.images[page];

  const links = useMemo(
    () => [
      { href: d.pbix, label: "Download .pbix", icon: Download, primary: true },
      { href: d.code, label: "Code", icon: Github },
      ...(d.project ? [{ href: d.project, label: "Project", icon: ExternalLink }] : []),
    ],
    [d],
  );

  return (
    <article className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-yellow-500/20 hover:border-yellow-500/40 transition-colors shadow-2xl shadow-yellow-500/5 overflow-hidden flex flex-col">
      <button type="button" onClick={() => onZoom(image)} className="relative group block cursor-zoom-in" aria-label={`Enlarge ${image.alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.alt} loading="lazy" className="w-full aspect-[16/9] object-cover object-top" />
        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <Maximize2 className="w-8 h-8 text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />
        </span>
      </button>

      {d.images.length > 1 && (
        <div className="flex gap-2 px-5 sm:px-6 pt-4">
          {d.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setPage(i)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                i === page ? "bg-yellow-500 text-black border-yellow-500" : "border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10"
              }`}
            >
              Page {i + 1}
            </button>
          ))}
        </div>
      )}

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="text-xs font-semibold uppercase tracking-widest text-yellow-500">{d.name}</div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">{d.title}</h3>
        <p className="text-sm text-gray-400 mt-3 leading-relaxed">{d.insight}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {d.tags.map((t) => (
            <span key={t} className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-xs font-semibold border border-yellow-500/30">{t}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {links.map(({ href, label, icon: Icon, primary }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                primary ? "bg-yellow-500 text-black hover:bg-yellow-400" : "border border-yellow-500/40 text-yellow-500 hover:bg-yellow-500/10"
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </a>
          ))}
        </div>

        {d.explore && (
          <div className="mt-5 pt-5 border-t border-yellow-500/10">
            <button
              type="button"
              onClick={() => setExploring(!exploring)}
              aria-expanded={exploring}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-500 hover:text-yellow-400 cursor-pointer"
            >
              {exploring ? "Hide interactive view" : "Explore it live"}
              <ChevronDown className={`w-4 h-4 transition-transform ${exploring ? "rotate-180" : ""}`} />
            </button>
            {exploring && <div className="mt-4">{d.explore === "tally" ? <TallyExplore /> : <SawtoothExplore />}</div>}
          </div>
        )}
      </div>
    </article>
  );
}

export function Dashboards() {
  const [zoomed, setZoomed] = useState<Dashboard["images"][number] | null>(null);

  return (
    <section id="dashboards" className="py-16 sm:py-20 px-4 sm:px-6 bg-black relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Power BI Dashboards</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4"></div>
          <p className="text-base sm:text-xl text-gray-400">
            Each one starts from a question. Download the .pbix to explore it in Power BI Desktop, or try the live views here.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {dashboards.map((d) => (
            <DashboardCard key={d.name} d={d} onZoom={setZoomed} />
          ))}
        </div>
      </div>

      {zoomed && <Lightbox image={zoomed} onClose={() => setZoomed(null)} />}
    </section>
  );
}
