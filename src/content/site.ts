// Content for the redesigned site. Long-form project data stays in portfolio.ts and dashboards.ts.

// The personal page is built but hidden until Haris is ready to show it.
export const showOffTheClock = false;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Dashboards", href: "/dashboards" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  ...(showOffTheClock ? [{ label: "Off the clock", href: "/off-the-clock" }] : []),
];

export type CaseStudy = {
  slug: string;
  name: string;
  kicker: string;
  finding: string;
  tags: string;
  intro: string;
  facts: { value: string; label: string }[];
  question: string;
  approach: string[];
  details?: { label: string; items: string[] };
  result: string;
  limits: string;
  image?: string;
  links: { label: string; href: string }[];
};

const gh = (r: string) => `https://github.com/Muhammad-Haris-3/${r}`;

// The five strongest projects, in the order they appear on the home page.
export const cases: CaseStudy[] = [
  {
    slug: "groundtruth",
    name: "Groundtruth",
    kicker: "Causal inference · 2026",
    finding:
      "Estimated a Wikipedia feature from its rollout dates, then graded it against the real trial. The careful answer missed by 9.6 points; the sloppy one matched, for the wrong reasons.",
    tags: "Causal inference · DuckDB",
    intro:
      "Can you measure a product launch without an experiment? I estimated the effect of a Wikipedia feature from its rollout dates, then marked that estimate against the randomised trial Wikipedia had already run.",
    facts: [
      { value: "+17%", label: "What the trial found" },
      { value: "+7%", label: "Careful estimate, 20 wikis" },
      { value: "+19%", label: "Obvious estimate, 31 wikis" },
      { value: "2 of 7", label: "Pre-registered checks failed" },
    ],
    question:
      "Analysts are asked \"did the thing we launched work?\" far more often than they get an experiment. The methods exist, but their answers usually cannot be checked. Here the true answer was known, so the method could be marked rather than believed.",
    approach: [
      "Wrote the rules down before touching the data: outcome, estimator, inclusion threshold and seven checks that could fail.",
      "Recovered switch-on dates for 300 wikis from the feature flag's git history and rebuilt the trial's outcome from public dumps.",
    ],
    details: {
      label: "the seven checks",
      items: [
        "No trend before switch-on: pass",
        "Fake dates, 18 months early: fail",
        "Placebo on established editors: pass",
        "Drop one rollout round: fragile",
        "Inclusion cut at 100 / 200 / 400: fragile",
        "Early and late wikis alike: fail",
        "No effect before launch: pass",
      ],
    },
    result:
      "The careful analysis gave +7% and could not rule out zero. The obvious analysis gave +19%, the closest match to the trial, because eleven wikis whose timing someone chose carried the effect. The best-looking answer was the one not to trust.",
    limits:
      "Not that the feature fails: the trial is better evidence and found a real gain. This design measures every newcomer on a treated wiki, most of whom never saw the feature, so a smaller number was expected from the start.",
    image: "/dashboards/groundtruth-dashboard.webp",
    links: [
      { label: "Live site", href: "https://groundtruth-jet.vercel.app" },
      { label: "Code", href: gh("Groundtruth") },
    ],
  },
  {
    slug: "endpoint",
    name: "Endpoint",
    kicker: "Research integrity · 2026",
    finding: "72.2% of 126,760 completed clinical trials never posted their results.",
    tags: "Research integrity · Python",
    intro:
      "Every clinical trial writes down what it will measure before it enrols anyone, and ClinicalTrials.gov keeps every dated edit to that promise. Nobody had checked the whole registry for edits made after the data was in.",
    facts: [
      { value: "126,760", label: "Completed trials checked" },
      { value: "72.2%", label: "Never posted results" },
      { value: "3.6%", label: "Posted within a year" },
      { value: "0", label: "Failures in either crawl" },
    ],
    question:
      "How often do trials report, and how often do they change their promised outcome after they can see the answer?",
    approach: [
      "Froze the cohort and hashed the analysis rules before collecting anything.",
      "Crawled the full version history of every trial, sharded and resumable, and recorded what each primary outcome was, what it became, and when.",
    ],
    result:
      "Most completed trials never posted results. The outcome-change rate turned out to track reporting itself: trials that posted results are flagged about 12 times as often as trials that posted nothing, so the sponsors who report best look like the worst offenders.",
    limits:
      "\"Never posted\" is a census, not a count of legal violations, and the outcome-change figure cannot yet be read as deliberate switching.",
    image: "/dashboards/endpoint-dashboard.webp",
    links: [
      { label: "Live findings", href: "https://muhammad-haris-3.github.io/Endpoint/" },
      { label: "Code", href: gh("Endpoint") },
    ],
  },
  {
    slug: "gridcast",
    name: "GridCast",
    kicker: "Forecasting · live",
    finding:
      "757,967 live carbon forecasts graded in public: National Grid wins the first 3 hours, my challenger model wins from 3 to 48.",
    tags: "Forecasting · dbt · live",
    intro:
      "A live service that forecasts Great Britain's grid carbon intensity 48 hours ahead, publishes every forecast before the outcome exists, then grades four models in public, including National Grid's own.",
    facts: [
      { value: "831,615", label: "Forecasts issued" },
      { value: "757,967", label: "Scored after the fact" },
      { value: "15.4", label: "ESO miss at 0-3 h (g/kWh)" },
      { value: "72-78%", label: "Real cover of 80% bands" },
    ],
    question:
      "Most forecasting projects report accuracy on data they already had. Would the forecasts hold up if every one were sealed before the outcome existed?",
    approach: [
      "Issued forecasts every half hour from four models: a seasonal baseline, persistence, a gradient-boosting challenger and the national grid operator's published forecast.",
      "Sealed each month's register and scored every model on the same periods only, after the outcome arrived.",
    ],
    result:
      "National Grid's own forecast is best for the next three hours. The challenger is best from 3 to 48 hours. Both seasonal baselines trail far behind, and the 80% intervals catch only 72-78% of outcomes.",
    limits:
      "A silent failure left the challenger without weather inputs for three weeks in August. Those rows stay in the register but are excluded from its score.",
    image: "/dashboards/gridcast-dashboard.webp",
    links: [
      { label: "Live scoreboard", href: "https://grid-cast-sigma.vercel.app" },
      { label: "Code", href: gh("GridCast") },
    ],
  },
  {
    slug: "triage",
    name: "Triage",
    kicker: "Model evaluation · 2026",
    finding:
      "A readmission model lost to counting prior admissions: lift 1.06x, and the 95% range includes no gain.",
    tags: "Model evaluation · scikit-learn",
    intro:
      "A hospital can follow up with a few hundred discharged patients a month. Triage asked which few hundred, and whether a model picks them better than a one-line rule.",
    facts: [
      { value: "94.0", label: "Model catches in top 200" },
      { value: "88.9", label: "Prior-admissions rule" },
      { value: "1.06x", label: "Lift, 95% CI 0.92-1.23" },
      { value: "-10", label: "Patients lost adding diagnosis" },
    ],
    question:
      "At the capacity a hospital actually has, does a gradient-boosted model beat sorting by one column?",
    approach: [
      "Set the kill criterion as a number before loading any data, and chose the strongest simple rule as the baseline, not the weakest.",
      "Split by patient, broke ties randomly and bootstrapped patients, so no leak or convention could manufacture a lift.",
    ],
    result:
      "The model does not beat counting prior admissions. Against age, the usual baseline, the same model would have looked like a 3.33x win. Adding diagnosis features raised AUC and reached ten fewer at-risk patients.",
    limits:
      "Not that the model is useless in general: this is one capacity, one dataset (1999-2008) and an untuned model, and it says nothing about whether follow-up calls work.",
    image: "/dashboards/triage-dashboard.webp",
    links: [
      { label: "Try it", href: "https://triage-brown.vercel.app" },
      { label: "Code", href: gh("Triage") },
    ],
  },
  {
    slug: "blackstart",
    name: "Blackstart",
    kicker: "Survival analysis · 2026",
    finding:
      "From 249M outage readings, poorer US counties are not restored measurably slower after the same storm.",
    tags: "Survival analysis · 249M rows",
    intro:
      "When the same storm hits two US counties, does the poorer one wait longer for its lights? Before asking that, Blackstart checked whether the outage archive could answer it at all.",
    facts: [
      { value: "249.3M", label: "Outage readings" },
      { value: "0.96", label: "Poorest vs richest (HR)" },
      { value: "0.88-1.04", label: "Bootstrap interval" },
      { value: "20.1M", label: "People in thin coverage" },
    ],
    question:
      "The only national outage archive scrapes utilities' public maps, so a utility with no map generates no outages. Is the silence ignorable, and if so, is restoration unequal?",
    approach: [
      "Measured who is missing from the archive across twelve years before fitting anything.",
      "Built 1.24M outage events, joined them to the storms that caused them, and fitted a stratified survival model, then ran a calm-day control and 33 robustness variants.",
    ],
    result:
      "After the same storm the poorest counties are not restored measurably slower (hazard ratio 0.96, interval 0.88 to 1.04, able to detect a 2.7% gap). The bigger gap is coverage: counties served by cooperatives go missing, whatever their income.",
    limits:
      "A null within this design and this archive: it cannot speak for the counties the archive does not see.",
    image: "/dashboards/blackstart-dashboard.webp",
    links: [{ label: "Code", href: gh("Blackstart") }],
  },
];

// Apps sit on the personal page, not in the analyst work.
export const apps = [
  { name: "Small Steps", state: "Play Store testing", what: "A habit app for building routines one small step at a time.", stack: "Mobile app" },
  { name: "Cadence", state: "Personal tool", what: "A private Windows time tracker that writes a short daily summary with the Claude API.", stack: "Python · FastAPI · Claude API", href: gh("Cadence") },
  { name: "InsightForge", state: "Live", what: "Upload a CSV and get quality checks, statistical tests, a model and a PDF report.", stack: "Next.js · FastAPI · scikit-learn", href: "https://insight-forge-beta.vercel.app" },
  { name: "Core Tracker", state: "Live", what: "A productivity web app built and improved in small iterations.", stack: "Web app", href: "https://core-tracker-sigma.vercel.app/" },
];

export const appNames = ["Cadence", "InsightForge", "Side Project", "Portfolio Project"];

export const skills = [
  { group: "Query and analyse", items: ["SQL (PostgreSQL, DuckDB)", "Python (pandas, scikit-learn)", "Statistics and A/B testing", "Causal inference, survival analysis"] },
  { group: "Visualise and report", items: ["Power BI and DAX", "Tableau", "KPI design", "Decision memos for non-technical readers"] },
  { group: "Data pipeline", items: ["dbt models and tests", "Data cleaning and validation", "Scheduled collection with GitHub Actions"] },
  { group: "Ways of working", items: ["Pre-registered decision rules", "Forecast and model evaluation", "Project planning and Agile"] },
];

export const principles = [
  { title: "Write the rule first", body: "The outcome, the method and the bar for success are fixed before I look at the data, so the answer cannot bend the question." },
  { title: "Grade against reality", body: "Forecasts are sealed before the outcome exists; estimates are marked against a known answer wherever one exists." },
  { title: "Publish either way", body: "Null results and failed checks are reported as findings, with the reason, not rewritten into a win." },
];

export const contact = {
  email: "hariskhokhar975@gmail.com",
  phone: "+92 312 7202135",
  location: "Multan, Pakistan",
  linkedin: "https://www.linkedin.com/in/muhammad-haris-khokhar/",
  github: "https://github.com/Muhammad-Haris-3",
};
