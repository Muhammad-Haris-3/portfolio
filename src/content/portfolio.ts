export const profile = {
  name: "Muhammad Haris",
  role: "Data Analyst",
  location: "Multan, Pakistan",
  intro:
    "I focus on turning data into clear insights and practical decisions. This portfolio brings together my education, certifications, projects, and contact details in a clean format that is easy to scan and easy to grow.",
  currentlyWorkingOn:
    "Building analytics projects around measurement, causal inference, and forecast evaluation - and looking for my first full-time data role.",
};

export const highlights = [
  {
    label: "Education",
    value: "3",
    detail: "University, college, and school milestones.",
  },
  {
    label: "Certifications",
    value: "7",
    detail: "Google, Oracle, IBM, Forage, and eHunar credentials.",
  },
  {
    label: "Projects",
    value: "21",
    detail: "Analytics case studies, product builds, and portfolio work.",
  },
];

export const education = [
  {
    school: "Bahauddin Zakariya University, Multan",
    period: "2022 - 2026",
    degree: "BS Computer Science",
    summary:
      "Graduated in 2026, having built the foundation for data analysis, problem solving, and applied technology work.",
  },
  {
    school: "KIPS College, Multan",
    period: "2020 - 2022",
    degree: "FSc Pre-Engineering",
    summary:
      "Completed pre-engineering studies before moving into university and analytics-focused work.",
  },
  {
    school: "Zavia School System, Multan",
    period: "2018 - 2020",
    degree: "Matriculation",
    summary:
      "Completed matric and built the early academic base that led into higher studies.",
  },
];

export const skills = [
  {
    category: "Data Analytics",
    items: ["Python", "Pandas", "R", "SQL", "Statistics"],
  },
  {
    category: "Learning Focus",
    items: ["Data Cleaning", "Visualization", "Regression", "Machine Learning"],
  },
  {
    category: "Tools",
    items: ["Coursera", "Google Data Analytics", "Advanced Data Analytics"],
  },
];

export const emailAddress = "hariskhokhar975@gmail.com";

export const gmailComposeUrl = (to = emailAddress, subject = "", body = "") => {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });

  if (subject) {
    params.set("su", subject);
  }

  if (body) {
    params.set("body", body);
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
};

export const specializationCertificates = [
  {
    name: "Oracle Cloud Infrastructure AI Foundations",
    issuer: "Oracle",
    status: "Completed",
    href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=81FD05025F55CC160D60299D2B1B1AFA35ABAF25066A9F5986C93CBECD64EA08",
    summary:
      "Oracle Cloud Infrastructure AI Foundations certification covering core OCI concepts and AI fundamentals.",
    courses: [
      {
        name: "Oracle Cloud Infrastructure AI Foundations",
        href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=81FD05025F55CC160D60299D2B1B1AFA35ABAF25066A9F5986C93CBECD64EA08",
      },
    ],
  },
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google · Coursera",
    group: "professional",
    status: "Completed",
    href: "https://coursera.org/share/a522ab96113cdb824d259861eba7f9f0",
    summary:
      "Specialization that combines the seven foundational Google Data Analytics courses plus job-search support with AI.",
    courses: [
      {
        name: "Foundations: Data, Data Everywhere",
        href: "https://coursera.org/share/236ab549cabcb578416ac35376fa9ab2",
      },
      {
        name: "Ask Questions to Make Data-Driven Decisions",
        href: "https://coursera.org/share/43ad1e0bc73a88b453f59485562bd785",
      },
      {
        name: "Prepare Data for Exploration",
        href: "https://coursera.org/share/7afecfe49f8b1dc82634e079ae51fa19",
      },
      {
        name: "Process Data from Dirty to Clean",
        href: "https://coursera.org/share/08dd33343c3ae957e976b1958d2785da",
      },
      {
        name: "Analyze Data to Answer Questions",
        href: "https://coursera.org/share/e689a3dc1794a0baecf8ac523c79d70c",
      },
      {
        name: "Share Data Through the Art of Visualization",
        href: "https://coursera.org/share/789f23153fa5778d23e7591be50d6652",
      },
      {
        name: "Data Analysis with R Programming",
        href: "https://coursera.org/share/91dc896e19e3e68b5062a061379ece88",
      },
      {
        name: "Google Data Analytics Capstone",
        href: "https://coursera.org/share/d2f8d50b3d914608075867dd76fa790c",
      },
      {
        name: "Accelerate Your Job Search with AI",
        href: "https://www.coursera.org/account/accomplishments/verify/5FG2759QZGZF",
      },
    ],
  },
  {
    name: "Google Advanced Data Analytics Professional Certificate",
    issuer: "Google · Coursera",
    group: "professional",
    status: "Completed",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/LHOHL4QWZZ3B",
    summary:
      "Completed the advanced track with statistics, regression, and machine learning.",
    courses: [
      {
        name: "Foundations of Data Science",
        href: "https://coursera.org/share/b99ab893aa4f15e12131b5ed71157d8a",
      },
      {
        name: "Go Beyond the Numbers: Translate Data into Insights",
        href: "https://www.coursera.org/account/accomplishments/verify/7O31Q5W1AQX8",
      },
      {
        name: "The Power of Statistics",
        href: "https://coursera.org/share/b0e1a3e41e519e5b8ac0559ee6ee7ad1",
      },
      {
        name: "Regression Analysis: Simplify Complex Data Relationships",
        href: "https://www.coursera.org/account/accomplishments/verify/BIDD4S738RUI",
      },
      {
        name: "The Nuts and Bolts of Machine Learning",
        href: "https://www.coursera.org/account/accomplishments/verify/FJTWJ21YFEVA",
      },
      {
        name: "Google Advanced Data Analytics Capstone",
        href: "https://www.coursera.org/account/accomplishments/verify/BVP2DYJXTNKJ",
      },
      {
        name: "Accelerate Your Job Search with AI",
        href: "https://www.coursera.org/account/accomplishments/verify/5FG2759QZGZF",
      },
    ],
  },
  {
    name: "Google Project Management Professional Certificate",
    issuer: "Google · Coursera",
    group: "professional",
    status: "Completed",
    href: "https://www.coursera.org/account/accomplishments/specialization/G5KS2HZYGKMD",
    summary:
      "Google's project management track: initiating, planning and running projects, Agile delivery, and a real-world capstone.",
    courses: [
      { name: "Project Initiation: Starting a Successful Project", href: "https://www.coursera.org/account/accomplishments/verify/PZL47MMYU0FS" },
      { name: "Project Planning: Putting It All Together", href: "https://www.coursera.org/account/accomplishments/verify/L04CP9HN3CZV" },
      { name: "Project Execution: Running the Project", href: "https://www.coursera.org/account/accomplishments/verify/6WKAH3E5TW9S" },
      { name: "Agile Project Management", href: "https://www.coursera.org/account/accomplishments/verify/V3SD8FBIH29A" },
      { name: "Capstone: Applying Project Management in the Real World", href: "https://www.coursera.org/account/accomplishments/verify/PQF4UYIEXUKY" },
      { name: "Accelerate Your Job Search with AI", href: "https://www.coursera.org/account/accomplishments/verify/5FG2759QZGZF" },
    ],
  },
  {
    name: "Job Simulation Certificate in Data Analytics",
    issuer: "Forage",
    status: "Completed",
    href: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a53c98f622c48f280718aa5_1783879276089_completion_certificate.pdf",
    summary:
      "A recent data analytics job simulation certificate that showcases practical, workplace-style analytics experience.",
    courses: [],
  },
  {
    name: "AI and Machine Learning Certificate",
    issuer: "Government of Punjab via eHunar",
    status: "Completed",
    href: "/machine-learning-ai-data-science.pdf",
    summary:
      "An AI and machine learning credential awarded through the Government of Punjab's eHunar platform.",
    courses: [
      {
        name: "Machine Learning, AI & Data Science",
        href: "/machine-learning-ai-data-science.pdf",
      },
    ],
  },
  {
    name: "Python Learning",
    issuer: "Coursera",
    status: "Completed",
    href: "https://coursera.org/share/a77b3baf309c16c724caf4c134d86ba0",
    summary:
      "Python courses that support my day-to-day analytics work and future projects.",
    courses: [
      {
        name: "Crash Course on Python",
        href: "https://coursera.org/share/a77b3baf309c16c724caf4c134d86ba0",
      },
      {
        name: "Get Started with Python",
        href: "https://coursera.org/share/6d7c2e0f913ec60e18a66aa2fd093f41",
      },
    ],
  },
  {
    name: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    status: "Completed",
    href: "https://skills.yourlearning.ibm.com/certificate/share/9118dfc092ewogICJsZWFybmVyQ05VTSIgOiAiODgzMTMyN1JFRyIsCiAgIm9iamVjdElkIiA6ICJQTEFOLUJDMEZBRUU4RTQzOSIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIgp97c8625d902-10",
    summary:
      "IBM SkillsBuild credential covering data fundamentals — how data is collected, structured, and turned into analysis.",
    courses: [],
  },
];

export const projects = [
  {
    name: "Sawtooth",
    summary:
      "Medicare grades every nursing home on a quarterly average of nurse staffing, and an average is a lossy summary — so a home could post a respectable number while running skeleton crews every Sunday. Sawtooth tested that against 49.2 million daily timecards and 20,543 held-out inspections, with the decision rule committed to git the day before the model ran. It came back null: ΔAUC +0.0054 against a pre-registered 0.03, interval across zero. The reason is the finding — a facility's 10th-percentile staffing day correlates 0.955 with its quarterly mean, so the floor and the level are the same number and there was never anything for the daily data to add. A significant agency-staffing signal turned up while examining the wreckage; it is published as a hypothesis for someone else to pre-register rather than rewritten into the win.",
    href: "https://sawtooth-henna.vercel.app",
    tags: ["Pre-registered", "Null Result", "DuckDB", "Live"],
  },
  {
    name: "Embargo",
    summary:
      "A finished trial's results are not published when the sponsor submits them — they enter a quality-control review, and until it ends the registry shows nothing at all, so a result sitting in the queue is indistinguishable from one that was never reported. Embargo measures the wait nobody had put together (median 81 days; 13.6% exceed a year, across 26,984 of them) and estimates how many results are unreadable right now. Its estimator failed the check fixed in advance, missing by up to 90% against a 10% tolerance — so the site publishes no queue figure at all, and names the check that stopped it.",
    href: "https://embargo-silk.vercel.app",
    tags: ["Right-Truncated Data", "Pre-registered", "PostgreSQL", "Live"],
  },
  {
    name: "Halflife",
    summary:
      "npm keeps the per-version download split for seven days and then deletes it, so whether a security advisory actually moves anyone off the versions it names cannot be answered with data that exists today — only by someone who started keeping the record first. Halflife polls 39,998 packages weekly into a public git history. The control arm it was pitched with turned out not to exist: advised versions run eight to twelve years old against controls aged in weeks, and comparing them would have returned a large clean result that was pure artefact.",
    href: "https://github.com/Muhammad-Haris-3/Halflife",
    tags: ["Event Study", "Pre-registered", "GitHub Actions", "Collecting"],
  },
  {
    name: "Endpoint",
    summary:
      "Every clinical trial declares what it will measure before enrolling anyone, and ClinicalTrials.gov keeps every dated edit to that promise — but nobody had checked the whole registry for edits made after the data was in. Endpoint crawled the full version history of all 126,760 completed interventional trials. 72.2% never posted results. 19.9% changed their promised outcome after they could see the answer, and the project's main finding is why that number cannot be read as switching: trials that posted results are flagged 12 times as often as trials that posted nothing, so the sponsors who report best look like the worst offenders. It is the reporting rate, measured twice.",
    href: "https://muhammad-haris-3.github.io/Endpoint/",
    tags: ["Research Integrity", "Pre-registered", "ClinicalTrials.gov", "Live"],
  },
  {
    name: "Downwind",
    summary:
      "Punjab triggers school closures and smog emergencies on one air quality number per district, and for 26 of its 35 covered districts that number comes from a single instrument. Where it can be checked, the assumption does not hold well: on the first day of observation Lahore's ten stations disagreed by 78 AQI points — three health categories at once. Downwind records what the network says, and what it fails to say, continuously on GitHub Actions, and publishes nothing until 60 days and 150,000 station-hours fixed in advance are met.",
    href: "https://github.com/Muhammad-Haris-3/Downwind",
    tags: ["Air Quality", "Pre-registered", "GitHub Actions", "Collecting"],
  },
  {
    name: "Actuary",
    summary:
      "FEMA scores every US county for expected annual loss — $76.7bn nationally — and the figure directs grant money, while FEMA's own documentation says it is not meant to predict. This scores it against losses that arrived after the data that built it. Nearly a third of the index cannot be checked by anyone, and the obvious way to check the rest turns out to be measuring bureaucratic persistence.",
    href: "https://actuary-ochre.vercel.app/",
    tags: ["Model Validation", "Out-of-Sample", "FEMA · NOAA · NFIP", "Live"],
  },
  {
    name: "Tally",
    summary:
      "Pakistan's Finance Ministry publishes a CPI inflation forecast every month, and nobody keeps score. Tally scored 57 months of them under a pre-registered test: the Ministry's mean absolute error is 1.40 points against 1.32 for a seasonal rule anyone could compute from last year's prices (Diebold–Mariano p = 0.50), and the actual figure lands inside its stated range one month in three. Since October 2026 a free GitHub Actions job collects weekly prices twice a day and issues Tally's own forecast before each release.",
    href: "https://github.com/Muhammad-Haris-3/Tally",
    tags: ["Forecast Evaluation", "Pre-registered", "Pakistan CPI", "GitHub Actions"],
  },
  {
    name: "Longtail",
    summary:
      "Every Steam launch is sized with a rule of thumb — year one is two to five times week one — and nobody publishes how wrong it is. Longtail forecasts a game's first-year demand from its first seven days and, on 3,889 games released in 2025, cut the typical error from 59% (the industry rule) and 55% (the best simple formula) to 46%, clearing a pre-registered bar. Since October 2026 every week's launches are forecast before their outcomes exist and graded at day 30, 90 and 365.",
    href: "https://github.com/Muhammad-Haris-3/Longtail",
    tags: ["Forecasting", "Gradient Boosting", "Pre-registered", "Live"],
  },
  {
    name: "Cadence",
    summary:
      "A private, local time tracker for Windows: a Python sampler records which window is in front and whether input happened, a FastAPI service serves the data, and an opt-in Claude API call turns each day's digest into a short written summary — with a structured system prompt, API error handling, and the cost of every call printed.",
    href: "https://github.com/Muhammad-Haris-3/Cadence",
    tags: ["LLM Integration", "Claude API", "FastAPI", "Python"],
  },
  {
    name: "Downfall",
    summary:
      "A station with no bikes records no demand, so the docks that fail most look like the docks nobody wants — and the data quietly recommends starving them further. Downfall watches all 2,508 New York bike-share stations, logs every stockout to an append-only register, and publishes no demand estimate until it has been marked against stations whose true demand was never hidden.",
    href: "https://downfall-sigma.vercel.app",
    tags: ["Censored Demand", "Survival Analysis", "GitHub Actions", "Live"],
  },
  {
    name: "Headway",
    summary:
      "Transit agencies publish millions of arrival predictions and their own error bars, and nobody keeps score. Headway records the MBTA’s predictions before the outcome exists and grades them — currently collecting, and publishing no accuracy figure until a threshold fixed before the data existed is met.",
    href: "https://headway-peach.vercel.app",
    tags: ["Data Engineering", "PostgreSQL", "FastAPI", "Live"],
  },
  {
    name: "Verdict",
    summary:
      "A short piece on why most A/B tests are read wrong. Checking a test daily instead of once turns the 5% false-positive rate you were promised into 28.6% — measured live in the browser, with the correction derived rather than quoted.",
    href: "https://verdict-lime.vercel.app",
    tags: ["Statistics", "Experimentation", "Next.js", "Live"],
  },
  {
    name: "Triage",
    summary:
      "A model that lost to counting. At the capacity a hospital actually has — a few hundred follow-up calls a month — a gradient-boosted model does not beat sorting by one column, and adding diagnosis features raised AUC while costing ten real patients.",
    href: "https://triage-brown.vercel.app",
    tags: ["Next.js", "FastAPI", "scikit-learn", "Live"],
  },
  {
    name: "Groundtruth",
    summary:
      "Estimates a feature's effect from observational data, then marks that estimate against the randomised trial that already measured it. The careful analysis missed by 9.6 points; the contaminated one missed by 2.4.",
    href: "https://groundtruth-jet.vercel.app",
    tags: ["Causal Inference", "Difference-in-Differences", "DuckDB", "Live"],
  },
  {
    name: "Bellwether",
    summary:
      "A model that scores live Wikipedia edits for revert risk, commits all 52,000+ forecasts to an append-only register before the outcome exists, and retrains and replaces itself when its own accuracy decays.",
    href: "https://bellwether-phi.vercel.app",
    tags: ["MLOps", "PostgreSQL", "scikit-learn", "Live"],
  },
  {
    name: "GridCast",
    summary:
      "A live carbon-intensity forecasting service that publishes every 48-hour forecast before the outcome exists, then grades all four competing models in public against National Grid's own.",
    href: "https://grid-cast-sigma.vercel.app",
    tags: ["Forecasting", "dbt", "scikit-learn", "Live"],
  },
  {
    name: "Final Year Project",
    summary:
      "Job Data Analysis: 785,000+ public job postings analyzed with SQL in PostgreSQL, turned into salary and skill-demand benchmarks in a live web app.",
    href: "https://job-data-analysis.vercel.app/",
    tags: ["Data Analysis", "Dashboard", "Vercel"],
  },
  {
    name: "Side Project",
    summary:
      "Core Tracker, a side build that shows practical product thinking and iterative implementation.",
    href: "https://core-tracker-sigma.vercel.app/",
    tags: ["Productivity", "Web App", "Live"],
  },
  {
    name: "OrderLens",
    summary:
      "Marketplace operations analytics over ~100,000 real orders, tracing which operational failures cost the most revenue and pricing the fix.",
    href: "https://github.com/Muhammad-Haris-3/OrderLens",
    tags: ["dbt", "PostgreSQL", "Statistics", "Tableau"],
  },
  {
    name: "InsightForge",
    summary:
      "A no-code analytics platform: upload a CSV and get quality checks, statistical tests, a predictive model, and a downloadable PDF report — backed by 203 automated tests across both layers.",
    href: "https://insight-forge-beta.vercel.app",
    tags: ["Next.js", "FastAPI", "scikit-learn", "Live"],
  },
  {
    name: "Portfolio Project",
    summary:
      "My public portfolio site that collects my background, certifications, and project links in one place.",
    href: "https://muhammad-haris-khokhar-portfolio.vercel.app/",
    tags: ["Portfolio", "Brand", "Responsive"],
  },
];

export const links = [
  { label: "GitHub", href: "https://github.com/Muhammad-Haris-3" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-haris-khokhar/",
  },
  { label: "X", href: "https://x.com/hariskhokhar975" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/muhammad_haris_khokhar/?hl=en",
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboards", href: "#dashboards" },
  { label: "Contact", href: "#contact" },
];

export const contactLinks = [
  { label: "Email", href: gmailComposeUrl() },
  { label: "GitHub", href: "https://github.com/Muhammad-Haris-3" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-haris-khokhar/",
  },
  { label: "X", href: "https://x.com/hariskhokhar975" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/muhammad_haris_khokhar/?hl=en",
  },
];

export const contactDetails = [
  { label: "Email", value: emailAddress },
  { label: "WhatsApp", value: "MuhammadHarisKhokhar" },
  { label: "Location", value: "Multan, Pakistan" },
];
