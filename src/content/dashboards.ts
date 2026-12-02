// Power BI dashboards. Images are exports in public/dashboards; each .pbix lives in
// its project's GitHub repo under powerbi/. Explore data is copied from the same CSVs
// the dashboards were built from (Tally: powerbi/tally.csv, Sawtooth: powerbi/weekday_staffing.csv).

const repo = (name: string) => `https://github.com/Muhammad-Haris-3/${name}`;
const pbix = (name: string, file: string) => `${repo(name)}/raw/main/powerbi/${encodeURIComponent(file)}`;

export type Dashboard = {
  name: string;
  title: string;
  insight: string;
  tags: string[];
  images: { src: string; alt: string }[];
  pbix: string;
  code: string;
  project?: string;
  explore?: "tally" | "sawtooth";
};

export const dashboards: Dashboard[] = [
  {
    name: "Sawtooth",
    title: "Who staffs America's nursing homes on weekends?",
    insight:
      "Across 14,690 nursing homes and 14.7M daily payroll rows, registered nurse hours per resident fall about 43% every weekend, from 0.70 to 0.39, while residents need the same care.",
    tags: ["Power BI", "DuckDB", "CMS data"],
    images: [{ src: "/dashboards/sawtooth-staffing.webp", alt: "Sawtooth staffing dashboard" }],
    pbix: pbix("Sawtooth", "Sawtooth Dashboard.pbix"),
    code: repo("Sawtooth"),
    project: "https://sawtooth-henna.vercel.app",
    explore: "sawtooth",
  },
  {
    name: "Tally",
    title: "Who forecasts Pakistan's inflation best?",
    insight:
      "Over 57 months the Finance Ministry's monthly CPI forecast missed by 1.40 points on average, against 1.32 for a simple seasonal rule, and the actual figure landed inside its stated range only one month in three.",
    tags: ["Power BI", "DAX", "Pakistan CPI"],
    images: [{ src: "/dashboards/tally-scorecard.webp", alt: "Tally forecast scorecard dashboard" }],
    pbix: pbix("Tally", "Tally Dashboard.pbix"),
    code: repo("Tally"),
    explore: "tally",
  },
  {
    name: "GridCast",
    title: "Who forecasts Britain's grid carbon best?",
    insight:
      "Across 757,967 live forecasts scored after the fact, National Grid ESO's own forecast is best for the next 3 hours (average miss 15.4 gCO₂/kWh), the challenger model is best from 3 to 48 hours, and the 80% bands catch only 72-78% of outcomes.",
    tags: ["Power BI", "Live data", "757,967 scored"],
    images: [{ src: "/dashboards/gridcast-dashboard.webp", alt: "GridCast live forecast scoreboard dashboard" }],
    pbix: pbix("GridCast", "Gridcast Dashboard.pbix"),
    code: repo("GridCast"),
    project: "https://grid-cast-sigma.vercel.app",
  },
  {
    name: "Blackstart",
    title: "Do poor counties wait longer for power?",
    insight:
      "From 249.3M outage readings, after the same storm the poorest counties are not restored measurably slower than the richest (hazard ratio 0.96, range 0.88 to 1.04), while the counties missing from the archive follow who owns the wires, not income.",
    tags: ["Power BI", "Survival analysis", "249.3M readings"],
    images: [{ src: "/dashboards/blackstart-dashboard.webp", alt: "Blackstart power restoration dashboard" }],
    pbix: `${repo("Blackstart")}/raw/master/powerbi/${encodeURIComponent("Blackstart Dashboard.pbix")}`,
    code: repo("Blackstart"),
  },
  {
    name: "Verdict",
    title: "What does peeking at an A/B test cost?",
    insight:
      "In simulated tests where nothing differs, looking once at the end gives 4.9% false winners; checking every day for four weeks gives 28.6%, nearly six times the 5% you were promised.",
    tags: ["Power BI", "Simulation", "A/B testing"],
    images: [{ src: "/dashboards/verdict-dashboard.webp", alt: "Verdict cost of peeking dashboard" }],
    pbix: pbix("Verdict", "Verdict Dashboard.pbix"),
    code: repo("Verdict"),
    project: "https://verdict-lime.vercel.app",
  },
  {
    name: "Triage",
    title: "Does a readmission model beat counting past admissions?",
    insight:
      "With room to call 200 discharged patients, a model catches 94.0 who return within 30 days and sorting by prior admissions catches 88.9: a lift of 1.06x whose 95% range (0.92 to 1.23) includes no gain. Adding diagnosis raised AUC and reached ten fewer patients.",
    tags: ["Power BI", "Python", "19,765 discharges"],
    images: [{ src: "/dashboards/triage-dashboard.webp", alt: "Triage model versus rule dashboard" }],
    pbix: pbix("Triage", "Triage Dashboard.pbix"),
    code: repo("Triage"),
    project: "https://triage-brown.vercel.app",
  },
  {
    name: "Groundtruth",
    title: "Can data alone find what the experiment found?",
    insight:
      "Wikipedia's trial of a newcomer feature found +17%. Estimated from rollout dates alone, the careful analysis gives +7% and cannot rule out zero, while the obvious one gives +19%, the closest match, for the wrong reasons.",
    tags: ["Power BI", "Causal inference", "31 wikis"],
    images: [{ src: "/dashboards/groundtruth-dashboard.webp", alt: "Groundtruth estimate versus experiment dashboard" }],
    pbix: pbix("Groundtruth", "GroundTruth Dashboard.pbix"),
    code: repo("Groundtruth"),
    project: "https://groundtruth-jet.vercel.app",
  },
  {
    name: "Actuary",
    title: "Does FEMA's risk index predict disaster losses?",
    insight:
      "Checked against 2020-26 losses, no hazard clears the 0.5 bar set in advance (the best, tornado, scores 0.36), 29% of the $76.7B index cannot be tested at all, and it sizes losses better (8 of 11 hazards) than it locates them (4 of 11).",
    tags: ["Power BI", "Python", "1.4M loss records"],
    images: [{ src: "/dashboards/actuary-dashboard.webp", alt: "Actuary risk index check dashboard" }],
    pbix: pbix("Actuary", "Actuary Dashboard.pbix"),
    code: repo("Actuary"),
    project: "https://actuary-ochre.vercel.app/",
  },
  {
    name: "Longtail",
    title: "How much does a Steam game's first week tell you?",
    insight:
      "The median game sells 2.7 times its first week over its first year, but only 58.6% of 3,889 games launched in 2025 land in the 2-5x band, and a model that reads week one cuts the typical error from 59.1% to 46.2%.",
    tags: ["Power BI", "Python", "3,889 games"],
    images: [{ src: "/dashboards/longtail-dashboard.webp", alt: "Longtail Steam launch forecast dashboard" }],
    pbix: pbix("Longtail", "Longtail Dashboard.pbix"),
    code: repo("Longtail"),
  },
  {
    name: "Endpoint",
    title: "How many finished clinical trials ever post results?",
    insight:
      "Of 126,760 completed interventional trials on ClinicalTrials.gov, 72.2% never posted results, and only 4,524 (3.6%) posted them within a year.",
    tags: ["Power BI", "Python", "126,760 trials"],
    images: [{ src: "/dashboards/endpoint-dashboard.webp", alt: "Endpoint clinical trial results dashboard" }],
    pbix: pbix("Endpoint", "Endpoint Dashboard.pbix"),
    code: repo("Endpoint"),
    project: "https://muhammad-haris-3.github.io/Endpoint/",
  },
  {
    name: "Reach",
    title: "Which New York defibrillators can you reach at night?",
    insight:
      "On a provisional availability model, only 18% of 11,982 registered defibrillators are reachable on nights and weekends, and six ZIP codes hold half of the 1,737 cardiac arrests that happened when nothing in their ZIP was reachable.",
    tags: ["Power BI", "Geospatial", "11,982 AEDs"],
    images: [{ src: "/dashboards/reach-dashboard.webp", alt: "Reach defibrillator access dashboard" }],
    pbix: pbix("Reach", "Reach Dashboard.pbix"),
    code: repo("Reach"),
  },
  {
    name: "Downfall",
    title: "When New York's bike stations run dry",
    insight:
      "354,816 empty-station episodes in three months: 90% of 2,519 stations ran dry at least once, the worst hour is 6 PM, and the quietest stations sat empty almost as long as the busiest.",
    tags: ["Power BI", "Python", "130M trips"],
    images: [
      { src: "/dashboards/downfall-stockouts.webp", alt: "Downfall stockouts dashboard page" },
      { src: "/dashboards/downfall-ridership.webp", alt: "Downfall ridership dashboard page" },
    ],
    pbix: pbix("downfall", "Downfall Dashboard.pbix"),
    code: repo("downfall"),
    project: "https://downfall-sigma.vercel.app",
  },
  {
    name: "OrderLens",
    title: "Customers punish broken promises, not slow delivery",
    insight:
      "Across 96,470 Brazilian e-commerce orders, on-time deliveries average a 4.29 review and late ones 2.27, and at the same wait, keeping the promised date is worth about a full star.",
    tags: ["Power BI", "dbt", "PostgreSQL"],
    images: [
      { src: "/dashboards/orderlens-delivery.webp", alt: "OrderLens delivery promise dashboard page" },
      { src: "/dashboards/orderlens-overview.webp", alt: "OrderLens overview dashboard page" },
    ],
    pbix: pbix("OrderLens", "OrderLens Dashboard.pbix"),
    code: repo("OrderLens"),
  },
];

// Finance Ministry forecast, simple seasonal rule and actual YoY CPI (%), by target month.
export const tallyMonths = [
  { m: '2020-07', actual: 9.3, ministry: 8.45, rule: 7.82 },
  { m: '2020-08', actual: 8.21, ministry: 9.05, rule: 8.06 },
  { m: '2020-09', actual: 9.04, ministry: 8.4, rule: 7.69 },
  { m: '2020-11', actual: 8.3, ministry: 8.3, rule: 8.07 },
  { m: '2020-12', actual: 7.97, ministry: 8.05, rule: 8.17 },
  { m: '2021-01', actual: 5.65, ministry: 7.699999999999999, rule: 6.58 },
  { m: '2021-05', actual: 10.87, ministry: 9.4, rule: 11.08 },
  { m: '2021-06', actual: 9.7, ministry: 9.5, rule: 10.41 },
  { m: '2021-07', actual: 8.4, ministry: 8.25, rule: 8.61 },
  { m: '2021-08', actual: 8.4, ministry: 8.399999999999999, rule: 8.23 },
  { m: '2021-09', actual: 8.98, ministry: 7.95, rule: 7.41 },
  { m: '2021-11', actual: 11.53, ministry: 9.0, rule: 8.94 },
  { m: '2022-03', actual: 12.72, ministry: 10.5, rule: 12.5 },
  { m: '2022-04', actual: 13.37, ministry: 12.0, rule: 12.64 },
  { m: '2022-05', actual: 13.76, ministry: 13.15, rule: 13.64 },
  { m: '2022-06', actual: 21.32, ministry: 15.0, rule: 14.28 },
  { m: '2022-07', actual: 24.93, ministry: 21.32, rule: 21.49 },
  { m: '2022-08', actual: 27.26, ministry: 24.93, rule: 25.0 },
  { m: '2022-10', actual: 26.56, ministry: 21.75, rule: 22.96 },
  { m: '2022-11', actual: 23.84, ministry: 24.0, rule: 24.27 },
  { m: '2022-12', actual: 24.5, ministry: 22.0, rule: 23.49 },
  { m: '2023-01', actual: 27.55, ministry: 25.0, rule: 24.82 },
  { m: '2023-05', actual: 37.97, ministry: 35.0, rule: 36.4 },
  { m: '2023-06', actual: 29.4, ministry: 32.0, rule: 31.78 },
  { m: '2023-07', actual: 28.31, ministry: 26.0, rule: 26.84 },
  { m: '2023-08', actual: 27.38, ministry: 30.0, rule: 26.63 },
  { m: '2023-09', actual: 31.44, ministry: 30.0, rule: 29.76 },
  { m: '2023-10', actual: 26.89, ministry: 28.0, rule: 28.66 },
  { m: '2023-11', actual: 29.23, ministry: 27.0, rule: 27.44 },
  { m: '2023-12', actual: 29.66, ministry: 28.0, rule: 28.35 },
  { m: '2024-01', actual: 28.34, ministry: 28.0, rule: 27.54 },
  { m: '2024-02', actual: 23.06, ministry: 25.0, rule: 24.72 },
  { m: '2024-03', actual: 20.68, ministry: 23.0, rule: 20.15 },
  { m: '2024-04', actual: 17.34, ministry: 19.0, rule: 19.13 },
  { m: '2024-05', actual: 11.8, ministry: 14.0, rule: 16.25 },
  { m: '2024-06', actual: 12.57, ministry: 13.0, rule: 13.66 },
  { m: '2024-10', actual: 7.17, ministry: 6.5, rule: 8.16 },
  { m: '2024-11', actual: 4.86, ministry: 6.3, rule: 6.13 },
  { m: '2024-12', actual: 4.1, ministry: 4.5, rule: 4.07 },
  { m: '2025-02', actual: 1.5, ministry: 2.5, rule: 3.66 },
  { m: '2025-03', actual: 0.7, ministry: 1.25, rule: 1.11 },
  { m: '2025-04', actual: 0.3, ministry: 1.75, rule: 1.9 },
  { m: '2025-05', actual: 3.46, ministry: 1.75, rule: 3.45 },
  { m: '2025-06', actual: 3.2, ministry: 3.5, rule: 4.45 },
  { m: '2025-07', actual: 4.1, ministry: 4.0, rule: 3.86 },
  { m: '2025-08', actual: 2.99, ministry: 4.5, rule: 4.89 },
  { m: '2025-09', actual: 5.6, ministry: 4.0, rule: 4.36 },
  { m: '2025-10', actual: 6.2, ministry: 5.5, rule: 6.53 },
  { m: '2025-11', actual: 6.1, ministry: 5.5, rule: 7.32 },
  { m: '2025-12', actual: 5.6, ministry: 6.0, rule: 6.15 },
  { m: '2026-01', actual: 5.8, ministry: 5.5, rule: 6.47 },
  { m: '2026-02', actual: 7.0, ministry: 6.5, rule: 8.04 },
  { m: '2026-03', actual: 7.3, ministry: 8.0, rule: 7.63 },
  { m: '2026-04', actual: 10.9, ministry: 8.5, rule: 8.98 },
  { m: '2026-06', actual: 11.1, ministry: 11.5, rule: 12.93 },
  { m: '2026-07', actual: 9.2, ministry: 9.5, rule: 11.02 },
  { m: '2026-08', actual: 11.1, ministry: 10.5, rule: 10.91 }
];

// National nurse hours per resident per day, by day of week (CMS PBJ, 2017 Q1 - 2019 Q3).
export const sawtoothWeekdays = [
  { day: "Mon", all: 3.859, rn: 0.673, aides: 2.286 },
  { day: "Tue", all: 3.969, rn: 0.7, aides: 2.345 },
  { day: "Wed", all: 4.002, rn: 0.703, aides: 2.367 },
  { day: "Thu", all: 3.964, rn: 0.693, aides: 2.348 },
  { day: "Fri", all: 3.856, rn: 0.664, aides: 2.292 },
  { day: "Sat", all: 3.311, rn: 0.395, aides: 2.149 },
  { day: "Sun", all: 3.253, rn: 0.39, aides: 2.105 },
];
