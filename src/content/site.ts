// Content for the redesigned site. Long-form project data stays in portfolio.ts and dashboards.ts.

// The personal page is built but hidden until Haris is ready to show it.
export const showOffTheClock = false;
// The poetry library is reachable by its URL on its own, so it can be checked before Off the clock goes public.
export const showPoetry = true;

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
  facts?: { value: string; label: string }[];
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

// Every other analyst project, each with its own page at /work/[slug].
export const more: CaseStudy[] = [
  {
    slug: "sawtooth", name: "Sawtooth", kicker: "Pre-registered study · null result", tags: "DuckDB · Python",
    finding: "Daily nurse-staffing data added nothing to Medicare's quarterly average when predicting inspection results.",
    intro: "Medicare grades nursing homes on a quarterly average of nurse staffing. Sawtooth asked whether the daily detail hidden by that average predicts inspection results better.",
    question: "Could a home post a respectable quarterly number while running skeleton crews every weekend, and would the daily data catch it?",
    approach: ["Tested 49.2 million daily timecards against 20,543 held-out inspections, with the decision rule committed to git the day before the model ran."],
    result: "Null: the gain in AUC was +0.0054 against a pre-registered 0.03, with the interval across zero. A home's worst staffing day correlates 0.955 with its quarterly mean, so the daily data had nothing new to add.",
    limits: "An agency-staffing signal turned up afterwards. It is published as a hypothesis for someone else to test, not as a finding.",
    image: "/dashboards/sawtooth-staffing.webp",
    links: [{ label: "Live site", href: "https://sawtooth-henna.vercel.app" }, { label: "Code", href: gh("Sawtooth") }],
  },
  {
    slug: "embargo", name: "Embargo", kicker: "Clinical trials · pre-registered", tags: "PostgreSQL · Python",
    finding: "Trial results wait a median of 81 days in review before anyone can read them; 13.6% wait over a year.",
    intro: "Submitted trial results enter a quality-control review, and until it ends the registry shows nothing, so a result in the queue looks the same as one never reported.",
    question: "How long do results wait in review, and how many are unreadable right now?",
    approach: ["Measured the review wait across 26,984 submissions, then built an estimator for the current queue and set its accuracy bar in advance."],
    result: "Median wait 81 days, with 13.6% over a year. The queue estimator missed by up to 90% against a 10% tolerance, so no queue figure is published.",
    limits: "No estimate of the current backlog: the check fixed beforehand stopped it, and the site says so.",
    links: [{ label: "Live site", href: "https://embargo-silk.vercel.app" }, { label: "Code", href: gh("Embargo") }],
  },
  {
    slug: "actuary", name: "Actuary", kicker: "Model validation · out of sample", tags: "Python · FEMA · NOAA",
    finding: "FEMA's $76.7bn disaster risk index clears no pre-set bar, and 29% of it cannot be checked at all.",
    intro: "FEMA scores every US county for expected disaster loss, and the figure directs grant money. Actuary scored the index against losses that arrived after the data that built it.",
    question: "Does the risk index predict where disaster losses actually land?",
    approach: ["Compared the March 2023 index with 439,152 storm records and 972,470 flood claims from 2020 to 2026, hazard by hazard, against a bar set in advance."],
    result: "No hazard clears the 0.5 bar (the best, tornado, scores 0.36). The index sizes losses better (8 of 11 hazards) than it locates them (4 of 11), and two flood records agree with each other only 0.40.",
    limits: "Not that the index over- or under-states losses: it was not built to predict, and a third of it cannot be tested.",
    image: "/dashboards/actuary-dashboard.webp",
    links: [{ label: "Live site", href: "https://actuary-ochre.vercel.app/" }, { label: "Code", href: gh("Actuary") }],
  },
  {
    slug: "tally", name: "Tally", kicker: "Forecast evaluation · Pakistan", tags: "Python · GitHub Actions",
    finding: "Pakistan's Finance Ministry forecasts inflation no better than a simple seasonal rule.",
    intro: "The Finance Ministry publishes a monthly CPI forecast and nobody keeps score. Tally does.",
    question: "Over 57 months, does the Ministry beat a rule anyone could compute from last year's prices?",
    approach: ["Scored every forecast under a pre-registered test, then automated weekly price collection to issue Tally's own forecast before each release."],
    result: "Average miss 1.40 points for the Ministry against 1.32 for the rule (Diebold-Mariano p = 0.50), and actual inflation landed inside the stated range only one month in three.",
    limits: "No difference is claimed between the two: the test cannot separate them.",
    image: "/dashboards/tally-scorecard.webp",
    links: [{ label: "Code", href: gh("Tally") }],
  },
  {
    slug: "longtail", name: "Longtail", kicker: "Forecasting · games", tags: "Python · gradient boosting",
    finding: "A game's first week predicts its first year better than the industry rule of thumb.",
    intro: "Steam launches are sized with a rule: year one is two to five times week one. Nobody publishes how wrong it is.",
    question: "Can a model reading the first seven days beat that rule?",
    approach: ["Forecast first-year demand for 3,889 games released in 2025, against the rule and the best simple formula, with a bar set beforehand."],
    result: "Typical error fell from 59% (the rule) and 55% (best formula) to 46%. The median year one is 2.7x week one, but only 58.6% of games land in the 2-5x band.",
    limits: "One year of launches on one store; live forecasts from October 2026 are graded at day 30, 90 and 365 as they mature.",
    image: "/dashboards/longtail-dashboard.webp",
    links: [{ label: "Code", href: gh("Longtail") }],
  },
  {
    slug: "verdict", name: "Verdict", kicker: "Experimentation · simulation", tags: "Statistics · A/B testing",
    finding: "Checking an A/B test every day turns a 5% false-win rate into 28.6%.",
    intro: "A short, live piece on the cost of peeking at an experiment before it finishes.",
    question: "How many false winners does daily checking create, and what threshold fixes it?",
    approach: ["Simulated 4,000 A/A tests in the browser, where both arms are identical, and recorded the smallest p-value each ever showed."],
    result: "4.9% false wins when looking once, 28.6% when looking daily for four weeks. The corrected threshold for 4 looks (0.0183) matches Pocock's published 0.0182.",
    limits: "Simulated data with fixed settings; real tests vary in traffic and length.",
    image: "/dashboards/verdict-dashboard.webp",
    links: [{ label: "Live site", href: "https://verdict-lime.vercel.app" }, { label: "Code", href: gh("Verdict") }],
  },
  {
    slug: "orderlens", name: "OrderLens", kicker: "Marketplace analytics", tags: "dbt · PostgreSQL · Tableau",
    finding: "Customers punish broken delivery promises, not slow delivery.",
    intro: "An end-to-end analysis of about 100,000 real marketplace orders, from nine raw CSVs to a costed recommendation.",
    question: "Which operational failures cost the most revenue, and what should be fixed first?",
    approach: ["Built a tested dimensional warehouse in dbt, then estimated the cost of a late delivery while controlling for wait, price, distance, category, region and season."],
    result: "At the same 10-13 day wait, orders on time scored 4.30 and late ones 3.31. Missing the promised date costs about 1.56 points on a 5-point scale once other factors are controlled.",
    limits: "One Brazilian marketplace over a fixed period; the estimate is about review scores, not repeat purchases.",
    image: "/dashboards/orderlens-delivery.webp",
    links: [{ label: "Code", href: gh("OrderLens") }],
  },
  {
    slug: "downfall", name: "Downfall", kicker: "Censored demand · collecting", tags: "Survival analysis · PostgreSQL",
    finding: "Empty bike docks record no demand, so the busiest failing stations look the quietest.",
    intro: "Downfall watches every New York bike-share station, records when each runs out and recovers, and estimates the demand never written down.",
    question: "How much demand is hidden at stations that run empty?",
    approach: ["Logs every stockout across 2,508 stations to an append-only register, and fixed the coverage floor and validation bar before the estimator existed."],
    result: "354,816 empty-station episodes in three months; 90% of stations ran dry at least once. No demand estimate is published until it passes the validation check.",
    limits: "No station is yet described as under-served: the estimate must first be marked against stations whose true demand was never hidden.",
    image: "/dashboards/downfall-stockouts.webp",
    links: [{ label: "Live site", href: "https://downfall-sigma.vercel.app" }, { label: "Code", href: gh("downfall") }],
  },
  {
    slug: "bellwether", name: "Bellwether", kicker: "Model monitoring", tags: "MLOps · PostgreSQL",
    finding: "A self-grading model whose advantage mostly comes from one input: how new an account is.",
    intro: "Bellwether scores live Wikipedia edits for the chance they will be undone, publishes each score before the outcome exists, and replaces its own model when accuracy decays.",
    question: "Can a system notice its own decay and be trusted about its model?",
    approach: ["Ran unattended from 10 August 2026: 65,667 edits collected and 48,064 forecasts committed before their outcomes existed, with every decision logged."],
    result: "Removing the account-age input drops the margin over a simple rule from 0.107 to 0.039, below the 0.050 required. The model is ordinary; the monitoring caught several of its own mistakes.",
    limits: "No live accuracy figure yet: outcomes settle after seven days, and a provisional number would break the project's own rule.",
    links: [{ label: "Live site", href: "https://bellwether-phi.vercel.app" }, { label: "Code", href: gh("Bellwether") }],
  },
  {
    slug: "halflife", name: "Halflife", kicker: "Event study · collecting", tags: "GitHub Actions · Python",
    finding: "npm deletes per-version download data after seven days, so the record has to be kept from now on.",
    intro: "Halflife keeps the record npm throws away, to test whether security advisories actually move people off the versions they name.",
    question: "After an advisory, do downloads of the affected versions fall?",
    approach: ["Polls 39,998 packages weekly into a public git history, under a frame frozen before collection began."],
    result: "Collecting. The planned control group turned out not to exist: advised versions are 8-12 years old against controls weeks old, which would have produced a large, false result.",
    limits: "Nothing is published until enough weeks of data exist.",
    links: [{ label: "Code", href: gh("Halflife") }],
  },
  {
    slug: "downwind", name: "Downwind", kicker: "Air quality · collecting", tags: "GitHub Actions · Python",
    finding: "For 26 of 35 Punjab districts, the official air quality number comes from a single instrument.",
    intro: "Punjab triggers school closures and smog emergencies on one air quality number per district. Downwind checks how far one station can be trusted.",
    question: "How wrong is a district number taken from a single station?",
    approach: ["Records the network's readings, and its gaps, continuously, with 60 days and 150,000 station-hours fixed in advance before any figure appears."],
    result: "Collecting. On the first day, Lahore's ten stations disagreed by 78 AQI points, three health categories at once.",
    limits: "No accuracy figure until the pre-set floors are met.",
    links: [{ label: "Code", href: gh("Downwind") }],
  },
  {
    slug: "headway", name: "Headway", kicker: "Transit · collecting", tags: "PostgreSQL · FastAPI",
    finding: "Transit agencies publish millions of arrival predictions and nobody keeps score.",
    intro: "Headway records the Boston MBTA's arrival predictions before the outcome exists, observes what actually happened, and grades them.",
    question: "How accurate are published arrival predictions and their error bars?",
    approach: ["Seals each day's predictions before arrivals happen, and fixed a floor of 7 days and 20,000 matched predictions before publishing."],
    result: "Collecting; no accuracy figure yet.",
    limits: "It forecasts nothing itself. It only referees the agency's own predictions.",
    links: [{ label: "Live site", href: "https://headway-peach.vercel.app" }, { label: "Code", href: gh("Headway") }],
  },
  {
    slug: "job-data-analysis", name: "Job Data Analysis", kicker: "Final year project", tags: "SQL · PostgreSQL",
    finding: "Salary and skill-demand benchmarks from 785,000+ public job postings.",
    intro: "My final year project: a SQL analysis of public job postings, published as a live web app.",
    question: "Which skills are in demand, and what do they pay?",
    approach: ["Analysed 785,000+ postings with SQL in PostgreSQL and turned the results into benchmarks."],
    result: "Salary and skill-demand benchmarks, browsable in a live app.",
    limits: "Postings, not hires: a listed salary is not a paid one.",
    links: [{ label: "Live site", href: "https://job-data-analysis.vercel.app/" }],
  },
];

export const allWork = [...cases, ...more];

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
