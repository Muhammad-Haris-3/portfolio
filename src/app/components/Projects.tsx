"use client";

import React, { useState, useEffect, type ReactElement } from 'react';
import {
  BarChart, Bar,
  AreaChart, Area,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, ReferenceLine,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { ExternalLink, ChevronDown, BarChart3, PieChart as PieIcon, TrendingUp, Activity, Zap, Radar, Target, type LucideIcon } from 'lucide-react';
import { projects } from '@/content/portfolio';

const tooltipStyle = { backgroundColor: '#000', border: '1px solid #eab308', borderRadius: '8px' };
const tooltipLabelStyle = { color: '#fff' };

// Sawtooth -> why the pre-registered claim came back null.
//
// Each bar is one "shape" feature built from daily timecards, plotted against
// its largest absolute correlation with a plain staffing level. Three of the
// six are near-restatements of the average they were supposed to beat: a
// facility's 10th-percentile day correlates 0.955 with its quarterly mean and
// 0.958 with its weekend mean. The floor and the level are the same number.
//
// Only the two agency features are genuinely independent of level - and they
// were not enough to move held-out AUC past the pre-registered threshold.
// Figures from analysis/diagnostics.json in Muhammad-Haris-3/Sawtooth.
const sawtoothData = [
  { feature: 'floor (p10)',   redundant: 0.958, independent: null },
  { feature: 'thin days',     redundant: 0.758, independent: null },
  { feature: 'long streak',   redundant: 0.599, independent: null },
  { feature: 'volatility',    redundant: null,  independent: 0.178 },
  { feature: 'agency swing',  redundant: null,  independent: 0.036 },
  { feature: 'agency share',  redundant: null,  independent: 0.017 },
];

// Actuary -> the same idea, scored two ways, and the ordering reverses.
//
// Real figures from data/m6/flood_two_instruments.csv. Riverine flood is the
// only hazard measured by two independent record-keepers, and the two agree
// with each other at only 0.401. The two naive rows are the SAME method --
// extrapolate the last decade -- differing only in which record supplied that
// decade. Tested on the record it came from, extrapolation beats the index
// (0.676 vs 0.438). Drawn from the other record, it loses (0.284 vs 0.438).
// The chart exists to show that a comparison can be decided by a methodological
// choice rather than by the thing being compared, which is the project's finding.
const actuaryData = [
  { predictor: 'Index EAL', nfip: 0.438, noaa: 0.303, subject: true },
  { predictor: 'Naive, same record', nfip: 0.676, noaa: 0.334, subject: false },
  { predictor: 'Naive, other record', nfip: 0.284, noaa: 0.274, subject: false },
];

// Downfall -> how long an outage lasts, and why the collector cannot sample.
//
// Real figures from FINDINGS.md M0-T6: 3.0 hours of continuous collection on
// Thursday 20 August, 15:50-18:50 New York time, 224 empty and 858 full
// outages, durations estimated by Kaplan-Meier so the 30 empty and 177 full
// outages still open when collection stopped count as at-least-this-long
// rather than being discarded -- dropping them roughly halves the answer. The
// reference line is the decision the table settles: a quarter of outages clear
// inside five minutes, so a five-minute cron would blur one event in four.
const downfallData = [
  { quantile: '25th percentile', empty: 4.7, full: 5.3 },
  { quantile: 'Median', empty: 9.9, full: 13.8 },
  { quantile: '75th percentile', empty: 25.6, full: 47.8 },
];

const DOWNFALL_SAMPLING_INTERVAL = 5;

// Halflife -> the control arm that could not be built, which is the finding.
// The pitch was to compare an advised version's decay against a version of the
// same package that no advisory named. Measured across 14 packages, the advised
// versions carry a median age of eight to twelve years and their would-be
// controls a median age of weeks: advisories name RANGES, so on a mature package
// nearly every old version is named by something and the untouched ones are the
// recent ones. Comparing a decade-old version's decay against a three-week-old
// version's growth returns a large, clean, entirely artefactual result - in
// exactly the direction the project hoped to find. Age in days, log scale,
// because a linear axis renders the control bars invisible.
const halflifeData = [
  { pkg: 'minimist', advised: 4399, control: 1416 },
  { pkg: 'semver', advised: 4171, control: 840 },
  { pkg: 'lodash', advised: 4113, control: 149 },
  { pkg: 'js-yaml', advised: 4005, control: 20 },
  { pkg: 'qs', advised: 3461, control: 103 },
  { pkg: 'ws', advised: 3201, control: 44 },
  { pkg: 'node-fetch', advised: 3112, control: 1322 },
  { pkg: 'tar', advised: 2529, control: 37 },
  { pkg: 'axios', advised: 1311, control: 70 },
];

// Groundtruth -> four answers to one question, and the wrong one wins.
//
// Real figures from results/comparison.json. The randomised trial found +16.9%
// on newcomer activation. The analysis that should NOT be believed lands at
// +19.3%, missing by 2.4 points; the defensible one lands at +7.3% and cannot be
// distinguished from zero, missing by 9.6. The chart exists to show that
// inversion, which is the finding of the project.
const groundtruthData = [
  { analysis: 'Randomised trial', effect: 16.9, kind: 'truth' },
  { analysis: 'All 31 wikis', effect: 19.3, kind: 'contaminated' },
  { analysis: 'Two-way fixed effects', effect: 10.1, kind: 'contaminated' },
  { analysis: 'Careful (20 wikis)', effect: 7.3, kind: 'careful' },
];

// Endpoint -> the "switching" rate is the reporting rate, measured twice.
//
// From FINDINGS.md F6, by lead sponsor: the share of trials that posted no
// results, beside the share flagged as changing their primary outcome after the
// data was in. The sponsors who report best appear to switch most, in near-exact
// rank order, because a trial that posts results has far more registry edits to
// flag. The 19.9% headline is not charted on its own for that reason.
const endpointData = [
  { sponsor: 'NIH', silent: 27.7, switching: 56.1 },
  { sponsor: 'Federal', silent: 35.7, switching: 39.5 },
  { sponsor: 'Industry', silent: 52.8, switching: 32.6 },
  { sponsor: 'Academic', silent: 79.8, switching: 14.7 },
  { sponsor: 'Other gov.', silent: 96.2, switching: 7.8 },
];

// Headway -> how precisely an arrival can be timed, on two clocks.
//
// NO ACCURACY FIGURE APPEARS HERE. The pre-registration requires seven days of
// ingestion and 20,000 matched predictions before any error number is
// published, and a portfolio card is still publishing. What is charted is the
// measurement finding M0 established: the bracket between the last observation
// showing a train approaching and the first showing it stopped, on our polling
// clock versus the MBTA feed's own timestamps. We poll every 4.2 seconds; the
// feed refreshes about every 20. Precision is a property of the source, not of
// the method -- an API key raises the request limit, not the refresh rate.
const headwayData = [
  { stat: 'Median', ours: 4.0, feed: 20.0 },
  { stat: 'p75', ours: 4.0, feed: 32.0 },
  { stat: 'p90', ours: 5.0, feed: 44.0 },
  { stat: 'p99', ours: 7.0, feed: 145.0 },
];

// Verdict -> what peeking costs, measured on A/A tests where no effect exists.
//
// Real figures from the simulation the site runs in the browser: both arms have
// the identical conversion rate, so every "winner" is false by construction.
// Looking once returns the 4.9% you were promised. Checking daily across four
// weeks -- 28 chances to be fooled -- returns 28.6%.
const verdictData = [
  { looks: '1 (at the end)', fpr: 4.9 },
  { looks: '2 (fortnightly)', fpr: 8.4 },
  { looks: '4 (weekly)', fpr: 12.9 },
  { looks: '7 (every 4d)', fpr: 17.2 },
  { looks: '14 (every 2d)', fpr: 23.2 },
  { looks: '28 (daily)', fpr: 28.6 },
];

const VERDICT_PROMISED = 5;

// Triage -> what each way of choosing catches, at the capacity a hospital has.
//
// Real figures from the live /comparison?k=200 endpoint, measured on 19,765
// held-out discharges with a base rate of 11.61%. The chart exists to show two
// things at once: the model sits barely above one integer column (94.0 against
// 88.9, a lift of 1.06x whose 95% interval spans 1.0), while age -- the rule
// most follow-up programmes actually use -- sits barely above picking at
// random. The expensive choice buys nothing measurable; the free one buys 3x.
const triageData = [
  { method: 'Prior admissions', caught: 88.9, served: true },
  { method: 'Model (untuned)', caught: 94.0, served: false },
  { method: 'Length of stay', caught: 30.1, served: false },
  { method: 'Age band', caught: 28.2, served: false },
  { method: 'Random', caught: 23.2, served: false },
];

const TRIAGE_RANDOM_FLOOR = 23.2;

// Bellwether -> how much of the model's margin rests on a single feature.
//
// Real figures from the live /kc2 endpoint, not illustrative: the offline
// backtest over 11,188 events puts the model 0.107 PR-AUC above the best
// single-feature baseline, and re-fitting without `account_newness` alone
// drops that to 0.039 — under the 0.05 the pre-registered promotion rule
// demands. The chart exists to show the finding the project publishes against
// itself, which is the reason to look at it at all.
const bellwetherData = [
  { variant: 'All 28 features', margin: 0.107 },
  { variant: 'Minus account age', margin: 0.039 },
];

const BELLWETHER_THRESHOLD = 0.05;

// GridCast -> what each choice actually costs, in gCO2/kWh.
//
// Real figures from the live planner (/v1/plan, 2-hour load, 24-hour window),
// not illustrative. The point of the chart is that the overnight habit almost
// everyone follows sits within 1% of not thinking about it at all.
const gridCastData = [
  { choice: 'Recommended', intensity: 52.5 },
  { choice: 'Random time', intensity: 125.6 },
  { choice: 'Wait til 3am', intensity: 166.8 },
  { choice: 'Run it now', intensity: 168.0 },
];

// Project 1: Job Data Analysis (Final Year Project) -> Job Market Openings BarChart
// From the live app's /api/all: postings per title (thousands) and average
// salary ($k) over the postings that list one.
const jobMarketData = [
  { role: 'Data Analyst', postings: 196, salary: 94 },
  { role: 'Data Engineer', postings: 186, salary: 130 },
  { role: 'Data Scientist', postings: 172, salary: 136 },
  { role: 'Business Analyst', postings: 49, salary: 91 },
  { role: 'ML Engineer', postings: 14, salary: 127 },
];

// Project 2: Core Tracker (Side Project) -> Weekly Focus Hours & Productivity AreaChart
const productivityData = [
  { day: 'Mon', tasks: 8, hours: 4.5 },
  { day: 'Tue', tasks: 12, hours: 6.0 },
  { day: 'Wed', tasks: 9, hours: 5.2 },
  { day: 'Thu', tasks: 14, hours: 7.5 },
  { day: 'Fri', tasks: 11, hours: 6.3 },
  { day: 'Sat', tasks: 5, hours: 3.0 },
  { day: 'Sun', tasks: 6, hours: 3.5 },
];

// Project 3: OrderLens -> Review score split by whether the quoted delivery date was met
const orderLensData = [
  { speed: 'Fast (1-3d)', kept: 4.4, broken: 3.4 },
  { speed: 'Normal (4-7d)', kept: 4.3, broken: 3.3 },
  { speed: 'Slow (8-14d)', kept: 4.1, broken: 3.1 },
  { speed: 'Very slow (15d+)', kept: 3.9, broken: 2.9 },
];

// Project 4: InsightForge -> Feature importance from the auto-fitted random forest baseline
const insightForgeData = [
  { feature: 'Delivery Days', importance: 32 },
  { feature: 'Order Value', importance: 24 },
  { feature: 'Product Category', importance: 18 },
  { feature: 'Freight Cost', importance: 15 },
  { feature: 'Seller Rating', importance: 11 },
];

// Project 5: Portfolio Traffic (Portfolio Project) -> Visitor Referral Source PieChart
const visitorData = [
  { name: 'LinkedIn', value: 45 },
  { name: 'GitHub', value: 25 },
  { name: 'Direct/Resume', value: 20 },
  { name: 'Search', value: 10 },
];

const COLORS = ['#eab308', '#fbbf24', '#facc15', '#fde047'];

type ProjectVisual = {
  icon: LucideIcon;
  chart: ReactElement;
  insight: string;
};

// Every series below sets isAnimationActive={false}. It is not a style choice
// and removing it empties the charts.
//
// Under recharts 3.9.2 with React 19.2.4 the entry animation never ticks, and
// the shapes that grow from nothing stay at nothing: a Bar animates its height
// up from 0 and a Pie its angle up from 0, and recharts declines to draw a
// rectangle of zero height or a sector of zero angle. So the layers rendered —
// <g class="recharts-bar-rectangle"> was present and correctly counted — with
// no shape inside them. Axes, gridlines, legends, tooltips and reference lines
// were unaffected throughout, which is what made it look like a working chart
// that happened to have no data.
//
// The Area chart was the tell: it alone still drew, because its path is fully
// shaped on the first frame and animation only reveals it. Five bar charts and
// one pie were blank on the live site; the area beside them was not.
//
// Rendering at final geometry sidesteps the animation entirely. The charts
// appear instantly instead of growing in.
//
// Keyed by the project name in @/content/portfolio
const projectVisuals: Record<string, ProjectVisual> = {
  Sawtooth: {
    icon: Activity,
    chart: (
      <BarChart data={sawtoothData} margin={{ left: 10, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="feature" stroke="#9ca3af" fontSize={11} interval={0} angle={-30} textAnchor="end" height={60} />
        <YAxis stroke="#9ca3af" domain={[0, 1]} ticks={[0, 0.25, 0.5, 0.75, 1]}
               label={{ value: 'Correlation with a plain staffing level', angle: -90, position: 'insideLeft', fill: '#9ca3af', fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine y={0.955} stroke="#f87171" strokeDasharray="6 4"
          label={{ value: 'the floor IS the average (r = 0.955)', fill: '#f87171', fontSize: 11, position: 'insideTopRight' }} />
        <Bar dataKey="redundant" name="Already contained in the average" fill="#eab308" isAnimationActive={false} />
        <Bar dataKey="independent" name="Genuinely new information" fill="#6b7280" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Medicare grades every nursing home in America on a 1-5 star scale built largely from a quarterly average of nurse hours per resident day. An average is a lossy summary, so the suspicion writes itself: a facility could post a respectable quarterly number while running skeleton crews every Sunday, swinging wildly day to day, or backfilling shifts with agency temps who have never met the residents. On paper it looks safe; in the building on a Tuesday in February it is not. The weekend drop is real - across 1,301,313 facility-days at 14,483 facilities, Sunday runs 7.2% below the weekday average, every week, all year. Testing whether that hidden shape predicts actual patient harm meant building the record first: 37 quarters of raw CMS Payroll-Based Journal timecards, 49,202,720 facility-days, 1.16 GB of Parquet queried through DuckDB, past three separate file-naming conventions, eight drifting column names, files that are cp1252 rather than UTF-8 (360 rows out of 1.3M abort a strict read of the whole file), and a quality flag CMS published for exactly one quarter and never again. The claim was then committed to git - threshold, confidence-interval rule, power floor and a promise to publish either way - the day before the model ran. It failed. On 20,543 held-out inspections containing 2,358 harm citations, adding every distributional feature moved discrimination by 0.0054 against a pre-registered 0.03, with an interval across zero. This chart is why. Three of the six features were elaborate restatements of the average they were meant to beat: the 10th-percentile day correlates 0.955 with the quarterly mean. Facilities are far more consistent week to week than the hidden-catastrophe story assumes, so there was never anything for the daily data to add. Two further things surfaced. Staffing in any measured form predicts a harm citation barely better than the base rate - baseline AUC 0.6118, and bed count is a more reliably significant predictor than any staffing metric, which is either a mechanical size effect or evidence that inspections are a noisy instrument. And the only features orthogonal to level, both about agency staffing, did carry a significant in-sample signal. The tempting move was to delete the pre-registration, rewrite the hypothesis as 'agency volatility predicts harm', and publish that as the win. The pre-registration, the amendment recording a leakage error caught in our own baseline, and the null are all still in the repository.",
  },
  Halflife: {
    icon: TrendingUp,
    chart: (
      <BarChart data={halflifeData} margin={{ left: 10, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="pkg" stroke="#9ca3af" fontSize={11} interval={0} angle={-30} textAnchor="end" height={60} />
        <YAxis stroke="#9ca3af" scale="log" domain={[10, 6000]} allowDataOverflow
               ticks={[10, 100, 1000, 5000]}
               label={{ value: 'Median version age at advisory (days, log)', angle: -90, position: 'insideLeft', fill: '#9ca3af', fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine y={365} stroke="#f87171" strokeDasharray="6 4"
          label={{ value: 'one year', fill: '#f87171', fontSize: 11, position: 'insideTopRight' }} />
        <Bar dataKey="advised" name="Versions an advisory named" fill="#eab308" isAnimationActive={false} />
        <Bar dataKey="control" name="Versions no advisory named (the proposed control)" fill="#6b7280" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "npm publishes the per-version download split for a rolling seven days and archives nothing. The historical distribution is not inconvenient to obtain, it is unobtainable after the fact by anyone, npm included - so the question of whether a security advisory actually moves anyone off the versions it names cannot be answered with data that exists today. It can only be answered by someone who started keeping the record first. This is that register: 39,998 npm packages polled weekly, committed to a public git history so that what was written and when is verifiable by any reader rather than asserted. The chart is the design this project killed before collecting anything. The pitch was to compare an advised version's decay against a version of the same package that no advisory named, using background churn as the counterfactual. Measured across 14 packages, that control arm does not exist: advisories name ranges, so on a mature package nearly every old version is named by something and the versions left untouched are the recent ones. Advised versions run a median eight to twelve years old against controls aged in weeks, and only 3 of 14 packages had a single age-overlapping pair. Comparing a decade-old version's decay against a three-week-old version's growth would have produced a large, clean, entirely artefactual result - in precisely the direction the project hoped to find. The naive comparison does not fail loudly; it fails by returning the answer you wanted. The design that replaced it uses the same version before and after the advisory, an event study where each version is its own control. That requires exactly what npm destroys, which is why the collection had to start before the analysis could exist. Everything downstream is fixed in advance: admissibility, the parallel-trends gate, the horizons, and a kill condition stating the effect size below which the published finding is that advisories do not move adoption at all. Two arithmetic errors in the storage plan and a rate limit that behaves per-IP rather than per-request were all caught by measuring rather than assuming - the frame is polled by eight sharded runners at 4.02 requests a second because one runner is refused above 0.5. No figure will be published until a threshold fixed before the first snapshot is met.",
  },
  Actuary: {
    icon: Target,
    chart: (
      <BarChart data={actuaryData} margin={{ left: 10, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="predictor" stroke="#9ca3af" fontSize={11} interval={0} />
        <YAxis stroke="#9ca3af" domain={[0, 0.75]}
               label={{ value: 'Rank correlation with realized loss', angle: -90, position: 'insideLeft', fill: '#9ca3af', fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine y={0.401} stroke="#f87171" strokeDasharray="6 4"
          label={{ value: 'The two records agree with each other at only 0.401', fill: '#f87171', fontSize: 11, position: 'insideTopRight' }} />
        <Bar dataKey="nfip" name="Scored on insurance claims" fill="#eab308" isAnimationActive={false} />
        <Bar dataKey="noaa" name="Scored on storm reports" fill="#6b7280" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "FEMA publishes a dollar figure for every county's expected annual loss - $76.72bn nationally - and it feeds federal grant scoring and resilience-zone designations, while FEMA's own documentation states it is not meant to predict how much damage a community will experience. No published study appeared to have checked it. The first finding is that most of it cannot be checked at all: 29.15% of its dollar value is untestable, and earthquake alone is 27.04% - untestable twice over, because damaging earthquakes recur on century timescales and the national storm database does not record earthquakes in the first place. On the 70.86% that can be scored, across 439,152 storm events out-of-sample against a March 2023 index built from loss records ending in 2019, no hazard met the standard fixed before the data was downloaded; the best is tornado at 0.359 and two are negative. Splitting the question shows the index beats naive extrapolation at sizing a loss for 8 of 11 hazards but at locating one for only 4 - and locating is the entire judgement a funding decision consumes. The chart is the part that went against the project's own first answer. Extrapolating the past decade appeared to beat the index almost everywhere, and survived a reporting-quality control and a shorter window. Flood is the only hazard with two independent record-keepers, and they agree with each other at just 0.401. Tested on the record it was built from, extrapolation wins 0.676 to 0.438; drawn from the other record, it loses 0.284 to 0.438. The advantage was substantially each record's own persistence - a county with flood policies in force claims again in both decades - scored as skill. The pre-registration was committed before any data was downloaded and amended three times, each amendment stating what had been seen, with every superseded version left standing in git.",
  },
  Downfall: {
    icon: Activity,
    chart: (
      <BarChart data={downfallData} margin={{ left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="quantile" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" unit="m"
               label={{ value: 'Outage duration (minutes)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine y={DOWNFALL_SAMPLING_INTERVAL} stroke="#f87171" strokeDasharray="6 4"
          label={{ value: 'A 5-minute cron blurs everything below this', fill: '#f87171', fontSize: 12, position: 'insideTopRight' }} />
        <Bar dataKey="empty" name="Empty docks (no bike to take)" fill="#eab308" isAnimationActive={false} />
        <Bar dataKey="full" name="Full docks (nowhere to return one)" fill="#6b7280" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Every public analysis of bike-share data reads trips as demand. But an empty station records nothing: the people who arrive, find no bike and walk away leave no row anywhere. Rebalancing then sends bikes to the stations that look busy, the starved ones empty sooner and record even less, and the measurement causes the outcome it appears to describe. What makes this checkable rather than arguable is that some stations never run out -- for those, observed demand is true demand, so the estimator can be marked by hiding a never-empty station's data during the hours a comparable station was dark and seeing whether it recovers the number that was there all along. The deliverable is that error, not the demand figure. None is published yet: the coverage floor and the validation threshold were committed before the estimator existed, and no station is described as under-served until they are cleared. The chart is what M0 did settle, over 3 hours of continuous collection across 2,508 stations -- half of empty docks refill within 9.9 minutes and a quarter within 4.7, so a collector sampling every five minutes would miss about one outage in four, which is why it runs continuously between crons rather than on them. Kaplan-Meier rather than means, because the 30 outages still open at the end are disproportionately the long ones. Two bugs are recorded rather than quietly fixed: a three-minute test that wrote to twelve files dated across three months, because events were filed by the timestamp they carried instead of the day they were observed; and 283 of 287 outages already running at cold start, whose apparent start is a lower bound wearing a measurement's clothes and is now flagged and refused.",
  },
  Headway: {
    icon: Radar,
    chart: (
      <BarChart data={headwayData} margin={{ left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="stat" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" unit="s"
               label={{ value: 'Arrival bracket width', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar dataKey="ours" name="Our polling (every 4.2s)" fill="#eab308" isAnimationActive={false} />
        <Bar dataKey="feed" name="The feed's own timestamps" fill="#6b7280" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Millions of people act on transit arrival predictions, and the agency publishes its own error bar alongside each one. Nobody has ever checked either. Headway records the MBTA's predictions before the outcome exists, into a register the ingesting role cannot UPDATE or DELETE -- enforced by database grant and tested by attempting both -- then observes what actually happened. It is currently collecting, and deliberately publishes no accuracy figure: the pre-registration requires seven continuous days and 20,000 matched predictions, and that floor was fixed before any data existed. The chart is the finding M0 did establish, and it is the reason the project is trustworthy rather than merely built. An arrival is bracketed between the last observation showing a train approaching and the first showing it stopped; that bracket is 4 seconds wide on our polling clock and 20 on the feed's own, because we poll five times faster than the data actually changes. Precision is a property of the source, not of the method. That mattered: taking arrival as the first stopped observation takes the upper end of a 20-second bracket and overstates it by about ten seconds, which had produced a clean, plausible, entirely publishable finding that trains run systematically late. Switching to the bracket midpoint shrank it by three quarters. What was nearly published was mostly the observer.",
  },
  Verdict: {
    icon: Activity,
    chart: (
      <BarChart data={verdictData} margin={{ left: 10, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="looks" stroke="#9ca3af" fontSize={10} interval={0} />
        <YAxis stroke="#9ca3af" unit="%" domain={[0, 32]}
               label={{ value: 'False positives', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine y={VERDICT_PROMISED} stroke="#f87171" strokeDasharray="6 4"
          label={{ value: 'The 5% you were promised', fill: '#f87171', fontSize: 12, position: 'insideTopRight' }} />
        <Bar dataKey="fpr" name="False positives, on tests with no real difference" isAnimationActive={false}>
          {verdictData.map((entry) => (
            <Cell key={entry.looks} fill={entry.fpr <= VERDICT_PROMISED + 0.5 ? '#eab308' : '#6b7280'} />
          ))}
        </Bar>
      </BarChart>
    ),
    insight:
      "Statistics promises you will be fooled 5% of the time, but that promise holds only if you look once, at a sample size fixed in advance. This simulates A/A tests -- both versions identical, so every winner it finds is false by construction -- and measures what happens when you check as it runs. One look returns 4.9%. Checking daily across four weeks gives 28 chances to be fooled and returns 28.6%: more than one in four apparent wins is nothing at all. The correction is derived rather than quoted. A single pass records the smallest p-value each experiment ever showed, which makes the false-positive rate at any threshold simply the share whose minimum fell below it, and the corrected threshold a percentile of the same distribution. At four looks that yields 0.0183 against Pocock's published 0.0182 -- the textbook answer, arrived at without being told it. Deliberately a single page with no backend: a database here would store nothing, and adding one to look substantial is the overstatement the project argues against.",
  },
  Triage: {
    icon: Target,
    chart: (
      <BarChart data={triageData} layout="vertical" margin={{ left: 30 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis
          type="number"
          stroke="#9ca3af"
          domain={[0, 100]}
          label={{ value: 'Readmissions caught in the top 200', position: 'insideBottom', offset: -4, fill: '#9ca3af', fontSize: 12 }}
        />
        <YAxis type="category" dataKey="method" stroke="#9ca3af" fontSize={11} width={130} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine
          x={TRIAGE_RANDOM_FLOOR}
          stroke="#f87171"
          strokeDasharray="6 4"
          label={{ value: 'Random floor (23.2)', fill: '#f87171', fontSize: 12, position: 'insideTopRight' }}
        />
        <Bar dataKey="caught" name="Caught in the 200 patients called" isAnimationActive={false}>
          {triageData.map((entry) => (
            <Cell key={entry.method} fill={entry.served ? '#eab308' : '#6b7280'} />
          ))}
        </Bar>
      </BarChart>
    ),
    insight:
      "A hospital can follow up with a few hundred discharged patients a month, so the only question that matters is which few hundred. Measured on 19,765 held-out discharges, ranking by one integer already in the record - how many times the patient was admitted in the past year - catches 88.9 of the 200 called. An untuned gradient-boosted model given all 41 fields catches 94.0: a lift of 1.06x whose 95% bootstrap interval, resampled at patient level, runs [0.92, 1.23] and therefore includes 1.0. The kill criterion for exactly that outcome was written into the specification before any data was loaded, and it fired. One declared retry adding diagnosis codes made it worse in the way that matters most: AUC rose from 0.6680 to 0.6731 while the patients actually reached fell from 94 to 84. An analyst following the metric the literature reports would have shipped the richer model and reached ten fewer of the people who came back. The deployed site serves its call list from prior admissions, never from the model, and shows the model only alongside the interval that disqualifies it.",
  },
  Endpoint: {
    icon: Activity,
    chart: (
      <BarChart data={endpointData} margin={{ left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="sponsor" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" unit="%" domain={[0, 100]}
               label={{ value: 'Share of trials', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar dataKey="silent" name="Posted no results" fill="#6b7280" isAnimationActive={false} />
        <Bar dataKey="switching" name="Flagged as switching outcome" fill="#eab308" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Every clinical trial registers the outcome it will measure before it enrols anyone, and ClinicalTrials.gov keeps every dated edit. Endpoint crawled the full version history of all 126,760 completed interventional trials — 126,760 of 126,760 histories and 54,203 of 54,203 version pairs, zero failures — against rules hashed and sealed before collection. 72.2% never posted results. 25,187 trials, 19.9%, changed their primary outcome after they could see the answer, and the chart is why that number cannot be read as switching. Trials that posted results are flagged at 59.0%; trials that posted nothing, at 4.8% — a 12-fold gap, because reporting results is what generates the registry edits being flagged. Broken out by sponsor it becomes a near-perfect inversion: NIH reports best and looks worst, other government sponsors report worst and look best. It is the reporting rate, measured twice. Four separate times a headline figure turned out to be substantially an artefact, and each time the project recorded the artefact instead of shipping the number.",
  },
  Groundtruth: {
    icon: Target,
    chart: (
      <BarChart data={groundtruthData} layout="vertical" margin={{ left: 30 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis type="number" stroke="#9ca3af" unit="%" domain={[0, 22]} />
        <YAxis type="category" dataKey="analysis" stroke="#9ca3af" fontSize={11} width={140} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine
          x={16.9}
          stroke="#4ade80"
          strokeDasharray="6 4"
          label={{ value: 'the truth', fill: '#4ade80', fontSize: 11, position: 'top' }}
        />
        <Bar dataKey="effect" name="Estimated effect on activation (%)" isAnimationActive={false}>
          {groundtruthData.map((entry) => (
            <Cell
              key={entry.analysis}
              fill={
                entry.kind === 'truth' ? '#4ade80' : entry.kind === 'careful' ? '#eab308' : '#6b7280'
              }
            />
          ))}
        </Bar>
      </BarChart>
    ),
    insight:
      "Wikipedia switched a newcomer feature on for language editions at different times, and separately ran a randomised trial of it and published the answer - so an observational estimate could be marked rather than believed. The rollout went alphabetically by language code, which makes the timing close to random and is what allows a cause to be separated from a coincidence. Eleven of thirty-one wikis were not timed that way, and measured alone they show a larger effect on a tighter interval than the twenty that were, which is backwards for a smaller sample and is what contamination looks like. The finding is the inversion: the careful analysis lands at +7.3% and cannot be distinguished from zero, while the analysis that should not be believed lands at +19.3% against the trial's +16.9% - close enough to look like a validated method. The pre-registration, committed alone in the first commit before any data existed, had already recorded that a close match was to be treated with suspicion rather than relief. Eight falsification tests, two of which failed, over 2.9 million newcomer accounts.",
  },
  Bellwether: {
    icon: Radar,
    chart: (
      <BarChart data={bellwetherData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="variant" stroke="#9ca3af" fontSize={12} />
        <YAxis
          stroke="#9ca3af"
          domain={[0, 0.12]}
          label={{ value: 'PR-AUC margin', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
        />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <ReferenceLine
          y={BELLWETHER_THRESHOLD}
          stroke="#f87171"
          strokeDasharray="6 4"
          label={{ value: 'Promotion threshold (0.05)', fill: '#f87171', fontSize: 12, position: 'insideTopRight' }}
        />
        <Bar dataKey="margin" name="Margin over best single-feature baseline" isAnimationActive={false}>
          {bellwetherData.map((entry) => (
            <Cell
              key={entry.variant}
              fill={entry.margin >= BELLWETHER_THRESHOLD ? '#eab308' : '#6b7280'}
            />
          ))}
        </Bar>
      </BarChart>
    ),
    insight:
      "Scores live English Wikipedia edits for the probability they will be reverted, writes each forecast to a register the writer role cannot UPDATE or DELETE — enforced by database grant, not by careful code — and grades itself only once the outcome has actually settled. 52,080 forecasts committed so far across two model versions, running unattended on scheduled jobs since 10 August. The finding it publishes rather than buries is the one charted here: on the 11,188-event backtest the model leads the best single-feature baseline by 0.107 PR-AUC, but re-fit without the single feature describing how new an account is, that margin falls to 0.039 — below the 0.05 its own pre-registered promotion rule requires. Twelve of the twenty-eight features measure exactly zero importance and were left in place, because removing them after seeing which scored badly would be selection. The claim is not that the model is good; it is that the system can be trusted about the model.",
  },
  GridCast: {
    icon: Zap,
    chart: (
      <BarChart data={gridCastData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="choice" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" label={{ value: 'gCO2/kWh', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar dataKey="intensity" name="Carbon intensity (gCO2/kWh)" isAnimationActive={false}>
          {gridCastData.map((entry) => (
            <Cell key={entry.choice} fill={entry.choice === 'Recommended' ? '#eab308' : '#6b7280'} />
          ))}
        </Bar>
      </BarChart>
    ),
    insight:
      "Forecasts GB grid carbon intensity 48 hours ahead and writes each one to an append-only register before the outcome exists, then scores it automatically once the actual arrives - against naive baselines and against National Grid ESO's own forecast, recorded at the horizon it was received. The finding that matters is behavioural: waiting until 3am, the advice almost everyone follows, lands within 1% of running immediately (166.8 vs 168.0 gCO2/kWh) and is worse than picking at random, because off-peak tariffs solve demand peaks rather than carbon. On a wind-and-solar grid the clean hours have moved to the middle of the day. A gradient-boosting model roughly halves the incumbent's error but is running as a scored challenger rather than serving, because the promotion rule was committed before either model existed and requires ~1,440 scored forecasts per horizon first.",
  },
  "Final Year Project": {
    icon: BarChart3,
    chart: (
      <BarChart data={jobMarketData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="role" stroke="#9ca3af" fontSize={12} />
        <YAxis yAxisId="left" stroke="#9ca3af" label={{ value: 'Postings (k)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" label={{ value: 'Avg Salary ($k)', angle: 90, position: 'insideRight', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar yAxisId="left" dataKey="postings" fill="#eab308" name="Postings (k)" isAnimationActive={false} />
        <Bar yAxisId="right" dataKey="salary" fill="#6b7280" name="Avg Salary ($k)" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "785,741 public job postings from 2023 (the lukebarousse/data_jobs dataset), loaded into PostgreSQL and queried with SQL. Data Analyst is the most-posted role at 196k postings but among the lower-paid at $94k average, while Data Scientists average $136k on postings that list a salary.",
  },
  "Side Project": {
    icon: TrendingUp,
    chart: (
      <AreaChart data={productivityData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="day" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Area type="monotone" dataKey="tasks" stroke="#eab308" fill="rgba(234, 179, 8, 0.2)" name="Tasks Completed" />
        <Area type="monotone" dataKey="hours" stroke="#6b7280" fill="rgba(107, 114, 128, 0.2)" name="Focus Hours" />
      </AreaChart>
    ),
    insight:
      "Tracks productivity metrics by linking focus timers to completed task frequencies, illustrating peak cognitive efficiency around Mid-Week (Thursday).",
  },
  OrderLens: {
    icon: BarChart3,
    chart: (
      <BarChart data={orderLensData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="speed" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" domain={[0, 5]} label={{ value: 'Avg Review Score', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar dataKey="kept" fill="#eab308" name="Promise Kept" isAnimationActive={false} />
        <Bar dataKey="broken" fill="#6b7280" name="Promise Broken" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Across ~100,000 marketplace orders, customers punish broken promises rather than slow delivery: missing the quoted date costs a full point on the 5-point review scale at every delivery speed. Extending quoted dates only on demonstrably bad routes cuts broken promises from 8.8% to 7.0% — roughly 560 fewer bad reviews a year at zero operational cost.",
  },
  InsightForge: {
    icon: Activity,
    chart: (
      <BarChart data={insightForgeData} layout="vertical" margin={{ left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis type="number" stroke="#9ca3af" unit="%" />
        <YAxis type="category" dataKey="feature" stroke="#9ca3af" fontSize={12} width={110} />
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
        <Legend wrapperStyle={{ color: '#fff' }} />
        <Bar dataKey="importance" fill="#eab308" name="Feature Importance (%)" isAnimationActive={false} />
      </BarChart>
    ),
    insight:
      "Upload a CSV and the pipeline runs quality checks, exploratory analysis, auto-selected statistical tests (t-test, ANOVA, chi-square) and a random-forest baseline on an 80/20 split, then surfaces feature importance plus a live what-if prediction simulator and a PDF report. Next.js front end, FastAPI back end, 203 automated tests across both layers.",
  },
  "Portfolio Project": {
    icon: PieIcon,
    chart: (
      <PieChart>
        <Pie
          data={visitorData}
          cx="50%"
          cy="50%"
          labelLine={true}
          label={({ name, value }) => `${name}: ${value}%`}
          outerRadius={90}
          fill="#8884d8"
          dataKey="value"
          isAnimationActive={false}
        >
          {visitorData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} labelStyle={tooltipLabelStyle} />
      </PieChart>
    ),
    insight:
      "Displays portfolio visitor attribution channels. LinkedIn represents the primary traffic referral vector (45%), followed closely by direct organic search.",
  },
};

// Cards start collapsed: name and tags only. Summary, chart and insight live
// behind "See more", and everything past the first few behind "See all".
const FEATURED_COUNT = 4;

// Dynamic client rendering safe wrapper to prevent SSR hydration mismatches
export function Projects() {
  const [mounted, setMounted] = useState(false);
  const [openName, setOpenName] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visible = showAll ? projects : projects.slice(0, FEATURED_COUNT);

  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 bg-black relative">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4"></div>
          <p className="text-base sm:text-xl text-gray-400">Open a project for the write-up and its chart</p>
        </div>

        <div className="space-y-6">
          {visible.map((project) => {
            const visual = projectVisuals[project.name];
            const Icon = visual?.icon ?? BarChart3;
            const isOpen = openName === project.name;

            return (
              <div key={project.name} className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl shadow-yellow-500/10 p-5 sm:p-6 md:p-8 border border-yellow-500/20 hover:border-yellow-500/40 transition-colors group text-left">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-yellow-500 transition-colors">{project.name}</h3>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name}`}
                    className="p-3 hover:bg-yellow-500/10 rounded-lg transition-colors border border-yellow-500/30 flex items-center justify-center flex-shrink-0"
                  >
                    <ExternalLink className="w-5 h-5 text-yellow-500" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full text-xs font-semibold border border-yellow-500/30">{tag}</span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setOpenName(isOpen ? null : project.name)}
                  aria-expanded={isOpen}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-500 hover:text-yellow-400 transition-colors cursor-pointer"
                >
                  {isOpen ? "See less" : "See more"}
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <>
                    <p className="text-gray-400 mt-5">{project.summary}</p>

                    {visual && (
                      <>
                        {/* Chart */}
                        <div className="h-64 sm:h-80 bg-black/50 rounded-xl p-2 sm:p-4 border border-yellow-500/10 flex items-center justify-center mt-6">
                          {mounted ? (
                            <ResponsiveContainer width="100%" height="100%">
                              {visual.chart}
                            </ResponsiveContainer>
                          ) : (
                            <div className="text-gray-500 flex items-center gap-2">
                              <Icon className="animate-pulse w-5 h-5" /> Loading Analytics Visuals...
                            </div>
                          )}
                        </div>

                        <div className="mt-6 p-4 bg-yellow-500/5 rounded-lg border border-yellow-500/20">
                          <p className="text-sm text-gray-300">
                            <strong className="text-yellow-500">Analytics Summary:</strong> {visual.insight}
                          </p>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {projects.length > FEATURED_COUNT && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => {
                if (showAll) setOpenName(null);
                setShowAll(!showAll);
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-yellow-500/40 text-yellow-500 font-semibold hover:bg-yellow-500/10 hover:border-yellow-500 transition-colors cursor-pointer"
            >
              {showAll ? `Show fewer` : `See all ${projects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
