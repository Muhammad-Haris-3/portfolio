"use client";

import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Brush,
} from "recharts";
import { MousePointerClick } from "lucide-react";
import { tallyMonths, sawtoothWeekdays } from "@/content/dashboards";

const tooltipStyle = { backgroundColor: "#241e1b", border: "1px solid #3a2f2a", borderRadius: "8px" };
const tooltipLabelStyle = { color: "#fff" };

const mae = (rows: typeof tallyMonths, key: "ministry" | "rule") =>
  rows.reduce((s, r) => s + Math.abs(r.actual - r[key]), 0) / rows.length;

// Drag the handles under the chart to pick any stretch of months; the two average
// misses are recomputed for exactly that stretch.
export function TallyExplore() {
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
            <CartesianGrid strokeDasharray="3 3" stroke="#3a2f2a" />
            <XAxis dataKey="m" stroke="#bcaea4" tick={{ fontSize: 11 }} minTickGap={30} />
            <YAxis stroke="#bcaea4" tick={{ fontSize: 11 }} unit="%" />
            <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} formatter={(v) => `${Number(v).toFixed(2)}%`} />
            <Legend />
            <Line type="monotone" dataKey="actual" name="Actual CPI" stroke="#f6efe9" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="ministry" name="Ministry forecast" stroke="#fb923c" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="rule" name="Simple rule" stroke="#38bdf8" strokeWidth={2} dot={false} />
            <Brush
              dataKey="m" height={22} stroke="#ff7a59" fill="#1b1513" travellerWidth={8}
              onChange={(r) => {
                if (r.startIndex !== undefined && r.endIndex !== undefined) setRange({ start: r.startIndex, end: r.endIndex });
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Hint text="Drag the handles under the chart to pick any period, for example only 2022–23, when inflation passed 30%." />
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
export function SawtoothExplore() {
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
              k === key ? "bg-accent text-on-accent border-accent" : "border-line text-muted hover:text-ink"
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
            <CartesianGrid strokeDasharray="3 3" stroke="#3a2f2a" vertical={false} />
            <XAxis dataKey="day" stroke="#bcaea4" tick={{ fontSize: 12 }} />
            <YAxis stroke="#bcaea4" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} cursor={{ fill: "rgba(255,122,89,0.08)" }} formatter={(v) => Number(v).toFixed(2)} />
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

function Stat({ label, value, sub, accent = "text-ink" }: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div className="rounded-xl border border-line bg-bg px-2 py-3">
      <div className="text-xs text-muted">{label}</div>
      <div className={`text-lg sm:text-xl font-bold mt-1 ${accent}`}>{value}</div>
      {sub && <div className="text-xs text-muted mt-0.5">{sub}</div>}
    </div>
  );
}

function Hint({ text }: { text: string }) {
  return (
    <p className="mt-3 flex items-start gap-2 text-xs text-muted">
      <MousePointerClick className="w-4 h-4 text-accent shrink-0" /> {text}
    </p>
  );
}

