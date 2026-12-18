import axiomRun from './data/axiom_ga_3612.json';
import charts from './data/charts.json';
import coverageRun from './data/coverage.json';
import effectiveRun from './data/effective_samples.json';
import enrolledRun from './data/enrolled_cliffs.json';
import familyLinesRun from './data/family_lines.json';
import instrumentRun from './data/simulated_instrument.json';
import interactionRun from './data/interaction.json';
import modelAnswersRun from './data/model_answers.json';
import policyBenchRun from './data/policybench_board.json';
import reformRun from './data/massachusetts_reform.json';
import stateBaselineRun from './data/state_baseline.json';

export type StateRow = (typeof charts.cross_section)[number];

export const crossSection = charts.cross_section;
export const lowest = crossSection[0];
export const median = crossSection[Math.floor(crossSection.length / 2)];
export const highest = crossSection[crossSection.length - 1];

const alaskaRow = crossSection.find((row) => row.code === 'AK');
if (!alaskaRow) throw new Error('No Alaska row');

// gov.states.ak.dor.permanent_fund_dividend and energy_relief for 2026, per person.
export const alaska = {
  dividend: 1_000,
  energyRelief: 200,
  payments: alaskaRow.other_benefits,
};

const massachusettsCrossSection = crossSection.find((row) => row.code === 'MA');
if (!massachusettsCrossSection) throw new Error('No Massachusetts row');
export const massachusettsRow = massachusettsCrossSection;

export const headlineEarnings = charts.headline_earnings;
export const family = charts.family;

// This family in Massachusetts, line by line: slides 3, 5 and 8.
export const familyLines = familyLinesRun;

const WATERFALL_STEPS: { key: keyof typeof familyLinesRun.lines; label: string[] }[] = [
  { key: 'earnings', label: ['Earnings'] },
  { key: 'federal_income_tax_before_refundable_credits', label: ['Federal', 'income tax'] },
  { key: 'federal_refundable_credits', label: ['Federal', 'credits'] },
  { key: 'payroll_tax', label: ['Payroll', 'tax'] },
  { key: 'state_income_tax_before_refundable_credits', label: ['State', 'income tax'] },
  { key: 'state_refundable_credits', label: ['State', 'credits'] },
  { key: 'snap', label: ['SNAP'] },
  { key: 'wic', label: ['WIC'] },
  { key: 'child_care_subsidy', label: ['Child care', 'subsidy'] },
  { key: 'child_care_bill', label: ['Child care', 'bill'] },
];

// Each step runs from the total before it to the total after it. Net resources closes the chart from zero.
export const waterfall = [
  ...WATERFALL_STEPS.reduce<{ key: string; label: string[]; value: number; from: number; to: number; kind: 'step' | 'total' }[]>(
    (steps, step, i) => {
      const value = familyLinesRun.lines[step.key] + 0;
      const from = i === 0 ? 0 : steps[i - 1].to;
      steps.push({ ...step, value, from, to: from + value, kind: i === 0 ? 'total' : 'step' });
      return steps;
    },
    [],
  ),
  {
    key: 'net_resources',
    label: ['Net', 'resources'],
    value: familyLinesRun.lines.net_resources,
    from: 0,
    to: familyLinesRun.lines.net_resources,
    kind: 'total' as const,
  },
];

// One row per model, in order of its middle answer, with every answer it gave.
const shownRows = modelAnswersRun.rows.filter((row) => row.shown).sort((a, b) => a.median - b.median);

const NUMBER_WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
export const countWord = (count: number) => NUMBER_WORDS[count] ?? String(count);

// A year of monthly SNAP as the arithmetic a reader can check: 9 × $297 + 3 × $330 = $3,663.
export function snapPath(months: number[]) {
  const counts = new Map<number, number>();
  for (const month of months) counts.set(month, (counts.get(month) ?? 0) + 1);
  const terms = [...counts.entries()].map(([amount, count]) => `${count} × ${usd(amount)}`);
  return `${terms.join(' + ')} = ${usd(months.reduce((sum, month) => sum + month, 0))}`;
}

export const modelAnswers = {
  referenceSnap: modelAnswersRun.reference_snap,
  referenceSnapWithoutSubsidy: modelAnswersRun.reference_snap_without_subsidy,
  shownRows,
  snap: modelAnswersRun.snap,
  table: modelAnswersRun.table,
  rows: modelAnswersRun.rows,
};

export const policyBench = {
  snapshot: policyBenchRun.snapshot,
  models: policyBenchRun.models,
  households: policyBenchRun.households,
  referenceVersion: policyBenchRun.reference_model_version,
  cards: policyBenchRun.cards,
  topTwoSnap: policyBenchRun.top_two_snap,
  bestScore: policyBenchRun.best_score,
  bestScoreByApril: policyBenchRun.best_score_by_april,
  namedScores: policyBenchRun.named_scores,
};

const districtPopulation = coverageRun.local_area_file.targets_by_family_and_level.find(
  (row) => row.family === 'census_population' && row.geography_level === 'congressional_district',
);
if (!districtPopulation) throw new Error('No congressional district targets');

export const coverage = {
  ...coverageRun,
  districtPopulationTargets: districtPopulation.n_targets,
};

// What Idaho's department posts for a new applicant in a family of three. analysis/household.py applies it.
export const idahoPostedLimit = charts.posted_limits.ID.monthly;
export const childCareBill = family.child_care_per_month * 12;
export const modelVersion = charts.policyengine_us_version;
export const modelCommit = charts.policyengine_us_commit.slice(0, 7);

export const spreads = charts.spreads;
export const programLines = charts.lines_by_program;
export const sweepEarnings = charts.sweep_earnings;
export const sweep = charts.sweep;
export const cliffs = charts.cliffs;
export const medianRates = charts.emtr;

export const cliffRanking = charts.cliff_ranking;
export const largestCliff = cliffRanking[0];

function largestLoss(changes: Record<string, number | undefined>) {
  const losses = Object.entries(changes).filter(
    ([key]) => !['earnings', 'net_resources', 'child_care_bill'].includes(key),
  );
  return losses.reduce((a, b) => ((b[1] ?? 0) < (a[1] ?? 0) ? b : a))[0];
}

export const subsidyDrivenCliffs = cliffRanking.filter(
  (cliff) => largestLoss(cliff.changes) === 'child_care_subsidy',
).length;

// The last $500 step at which a family already in the program still draws a subsidy.
export function enrolledExit(code: string) {
  const row = enrolledRun.rows.find((candidate) => candidate.code === code);
  if (!row) throw new Error(`No enrolled run for ${code}`);
  return row.enrolled.exit;
}

export function spreadAt(earnings: number) {
  const row = spreads.find((spread) => spread.earnings === earnings);
  if (!row) throw new Error(`No spread at ${earnings}`);
  return row;
}

export function medianRateAt(earnings: number) {
  const row = medianRates.find((rate) => rate.earnings === earnings);
  if (!row) throw new Error(`No rate at ${earnings}`);
  return row.median;
}

const withSubsidy = interactionRun.with_subsidy;
const withoutSubsidy = interactionRun.without_subsidy;

export const interaction = {
  subsidy: withSubsidy.child_care_subsidy,
  snapChange: withSubsidy.snap - withoutSubsidy.snap,
  netChange: withSubsidy.net_resources - withoutSubsidy.net_resources,
};

function instrumentLine(key: 'snap_eligible_share' | 'child_medicaid_chip_share', label: string) {
  const values = instrumentRun.rows
    .map((row) => ({ code: row.state, value: row[key] }))
    .sort((a, b) => a.value - b.value);
  return { key, label, values };
}

export const instrument = {
  year: instrumentRun.year,
  households: instrumentRun.households,
  people: instrumentRun.people,
  rows: instrumentRun.rows,
  lines: [
    instrumentLine('snap_eligible_share', 'SNAP eligibility'),
    instrumentLine('child_medicaid_chip_share', 'Child Medicaid or CHIP eligibility'),
  ],
};

const massachusettsBaseline = stateBaselineRun.rows.find((row) => row.state === 'MA');
if (!massachusettsBaseline) throw new Error('No Massachusetts baseline');

export const massachusetts = {
  current: reformRun.current,
  reformed: reformRun.reformed,
  cost: reformRun.state_cost,
  householdGain: reformRun.household_gain,
  gainingShare: reformRun.households_gaining_share,
  anyHouseholdLoses: reformRun.any_household_loses,
  gapReduction: reformRun.baseline_poverty_gap - reformRun.reformed_poverty_gap,
  records: reformRun.household_records,
  effectiveHouseholds: Math.round(reformRun.effective_households),
  effectiveHouseholdsWithChildren: Math.round(reformRun.effective_households_with_children),
  peopleCrossingThreshold: reformRun.people_crossing_threshold,
  childPoverty: [reformRun.baseline_child_poverty, reformRun.reformed_child_poverty],
  childRateChange: 100 * (reformRun.baseline_child_poverty - reformRun.reformed_child_poverty),
  modelChildRate: massachusettsBaseline.child_spm_percent,
  censusChildRate: massachusettsBaseline.census_percent,
};

const effectiveSamples = effectiveRun.local_area.rows
  .map((row) => row.effective_households_with_children)
  .sort((a, b) => a - b);
const censusGaps = stateBaselineRun.rows.map((row) =>
  Math.abs(row.child_spm_percent - row.census_percent),
);

export const stateBaseline = {
  rows: stateBaselineRun.rows,
  medianEffective: Math.round(effectiveSamples[Math.floor(effectiveSamples.length / 2)]),
  meanCensusGap: censusGaps.reduce((sum, gap) => sum + gap, 0) / censusGaps.length,
  beyondCensusMargin: stateBaselineRun.rows.filter(
    (row, i) => censusGaps[i] > row.census_margin,
  ).length,
  modelExceedsCensus: stateBaselineRun.rows.filter(
    (row) => row.child_spm_percent > row.census_percent,
  ).length,
};

export const axiomEngineVersion = axiomRun.engine.engine_version;

const DEDUCTION_KEY = 'us-ga:policies/dfcs/snap/3612#earned_income_deduction';

function axiomDeduction(index: number) {
  const outputs = axiomRun.results[index].stdout?.results[0].outputs;
  const output = outputs?.[DEDUCTION_KEY as keyof typeof outputs] as
    | { value: { value: string } }
    | undefined;
  if (!output) throw new Error(`No deduction in Axiom result ${index}`);
  return Number(output.value.value);
}

export const axiomRuns = {
  monthlyEarnings: Number(axiomRun.monthly_earnings),
  deduction: axiomDeduction(0),
  beforeEffectiveDate: axiomRun.results[1],
};

export function longDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** A Microcosm build's commit, if its name carries one, and the date it was built. */
export function microcosmBuild(revision: string) {
  const match = revision.match(/(?:-([0-9a-f]{7}))?-(\d{4})(\d{2})(\d{2})(?:T\d{6}Z)?$/);
  if (!match) throw new Error(`No build date in ${revision}`);
  const [, commit, year, month, day] = match;
  return { commit, date: longDate(`${year}-${month}-${day}`) };
}

// The deck stays a snapshot of the talk on November 5, 2026. Each slide with figures prints one of
// these lines: the date and the policyengine-us version behind its figures, and its data build where
// one applies. Every figure file the lines cover last changed on or before that date.
const TALK = longDate('2026-11-05');
const reformBuild = microcosmBuild(reformRun.dataset.split('@')[1]);
const nationalBuild = microcosmBuild(coverageRun.default_file.revision);
const localBuild = microcosmBuild(coverageRun.local_area_file.revision);
// EVIDENCE.md, "Computed results": CliffWatch reported 1.755.5 on November 4, and Build ran 2.2.1 on November 5.
export const appVersions = { cliffWatch: '1.755.5', build: '2.2.1' };

export const asOf = {
  model: `As of ${TALK}, policyengine-us ${modelVersion}.`,
  reform: `As of ${TALK}, policyengine-us ${reformRun.policyengine_us_version} on Microcosm’s local-area file, build ${reformBuild.commit} of ${reformBuild.date}.`,
  instrument: `As of ${TALK}, policyengine-us ${instrumentRun.policyengine_us_version}. We didn’t record which Microcosm build we drew the sample from.`,
  webApps: `As of November 4 and 5, 2026: CliffWatch ran policyengine-us ${appVersions.cliffWatch} and Build ran ${appVersions.build}. We don’t know which file Build’s report read.`,
  // coverage.json records no version for its counts. A December 18 recount matched 2.90.2, 2.90.3 and 2.90.4,
  // and not 2.90.1; the tracker still prints its own snapshot line.
  rules: `As of ${TALK}: model version not recorded for the counts, which match policyengine-us 2.90.2 to 2.90.4.`,
  data: `As of ${TALK}: Microcosm’s national file, build of ${nationalBuild.date}, and its local-area file, build ${localBuild.commit} of ${localBuild.date}.`,
  axiom: `As of ${TALK}, Axiom Rules Engine ${axiomRun.engine.engine_version}.`,
};

export function usd(value: number) {
  const sign = value < 0 ? '−' : '';
  return `${sign}$${Math.abs(Math.round(value)).toLocaleString('en-US')}`;
}

export function usdCents(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function millions(value: number) {
  return `$${Math.round(value / 1_000_000)} million`;
}

export function percent(share: number) {
  return `${(share * 100).toFixed(1)}%`;
}
