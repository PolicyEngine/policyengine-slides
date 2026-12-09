// Facts and links for the European Commission deck.
//
// Read on 9 December 2026 from microcosm.institute (site source at 6f87053),
// the public calibration dashboard's API, Microcosm main at c32b2aae and the
// imputation paper (main at 4b2e074). Microcosm code links are pinned to
// c32b2aae. README.md lists where each figure comes from.
const microcosmCommit = "c32b2aae16ebf1c54651f22b2089788736b7dcb0";
const microcosm = `https://github.com/PolicyEngine/microcosm/blob/${microcosmCommit}`;
const microcosmTree = `https://github.com/PolicyEngine/microcosm/tree/${microcosmCommit}`;
const site = "https://microcosm.institute";

export type Link = { label: string; href: string };

export const links = {
  site: { label: "microcosm.institute", href: site },
  papers: { label: "All papers", href: `${site}/papers` },
  imputationPaper: { label: "Imputation paper", href: `${site}/support/paper` },
  calibrationPaper: { label: "Calibration paper plan", href: `${site}/calibration/paper` },
  sparsityPaper: { label: "L0 paper", href: `${site}/sparsity/paper` },
  evaluationPaper: { label: "Evaluation harness", href: `${site}/evaluation/paper` },
  compositionPaper: { label: "Composition design", href: `${site}/composition/paper` },
  dynamicsPaper: { label: "Dynamics working paper", href: `${site}/dynamics/paper` },
  firmsPaper: { label: "Firms preprint", href: `${site}/firms/paper` },
  anywhere: { label: "Open microsimulation anywhere", href: `${site}/anywhere` },
  support: { label: "Support", href: `${site}/support` },
  calibration: { label: "Calibration", href: `${site}/calibration` },
  sparsity: { label: "Sparsity", href: `${site}/sparsity` },
  evaluation: { label: "Evaluation", href: `${site}/evaluation` },
  composition: { label: "Composition", href: `${site}/composition` },
  dynamics: { label: "Dynamics", href: `${site}/dynamics` },
  ukMethodology: { label: "UK methodology", href: `${site}/methodology/uk` },
  dashboard: { label: "Calibration dashboard", href: `${site}/calibration/dashboard` },
  github: {
    label: "github.com/PolicyEngine/microcosm",
    href: "https://github.com/PolicyEngine/microcosm",
  },
  design: { label: "Design charter", href: `${microcosm}/DESIGN.md` },
  concepts: {
    label: "Concepts and transfer rules",
    href: `${microcosm}/docs/concept-schema-transport-adr.md`,
  },
  factToTarget: { label: "From facts to targets", href: `${microcosm}/docs/us-fact-to-target.md` },
  solver: {
    label: "Calibration solver",
    href: `${microcosm}/packages/microcosm-calibrate/src/microcosm/calibrate/solve.py`,
  },
  usImputation: {
    label: "US imputation spec",
    href: `${microcosm}/packages/microcosm-build/src/microcosm/build/us/spec/imputation.yaml`,
  },
  beBuild: {
    label: "Belgian build files",
    href: `${microcosmTree}/packages/microcosm-build/src/microcosm/build/be`,
  },
  chronicle: { label: "Chronicle", href: "https://github.com/PolicyEngine/chronicle" },
  popdgp: { label: "popdgp harness", href: "https://github.com/PolicyEngine/popdgp" },
  usReleases: {
    label: "US releases on Hugging Face",
    href: "https://huggingface.co/datasets/policyengine/populace-us/tree/main",
  },
  pilotIssue: {
    label: "Belgian pilot, microcosm#259",
    href: "https://github.com/PolicyEngine/microcosm/issues/259",
  },
  enginesReport: {
    label: "Record-by-record comparison, 6 July 2026",
    href: "https://github.com/TheAxiomFoundation/axiom-oracles/blob/main/reports/be-euromod-per-record-2026-07-06.md",
  },
  coupleTax: {
    label: "rulespec-be#118",
    href: "https://github.com/TheAxiomFoundation/rulespec-be/pull/118",
  },
  euromodReport: {
    label: "EUROMOD Country Report Belgium 2025",
    href: "https://euromod-web.jrc.ec.europa.eu/sites/default/files/2025-02/Y15_CR_BE_final.pdf",
  },
} satisfies Record<string, Link>;

export const agenda = [
  {
    title: "Why we build our own microdata",
    text: "What household surveys miss, and what a tax-benefit model needs from its data",
  },
  {
    title: "Microcosm, the stack",
    text: "One weighted frame, six strategies and a paper for each",
  },
  {
    title: "The pipeline, step by step",
    text: "Sources, imputation, targets, calibration, selection, checks and release",
  },
  {
    title: "Microcosm in the US and the UK",
    text: "Sources, calibration targets and the calibration dashboard",
  },
  {
    title: "Belgium: a transfer dataset",
    text: "Open US households reweighted to Belgian totals, and how we test the method",
  },
];

// Survey estimates as a share of a benchmark, as in the JRC Seville deck
// (slideshows/jrc-seville-harness-2026/text.ts), where the sources are set out.
export const surveyGaps = [
  { label: "US SNAP benefit dollars", sub: "CPS ASEC against USDA benefit totals, 2025", share: 45 },
  {
    label: "US pension and retirement income",
    sub: "CPS against linked tax records, 2017",
    share: 56,
  },
  {
    label: "GB Universal Credit benefit units",
    sub: "FRS against DWP records, 2023–24",
    share: 67,
  },
  {
    label: "EU-SILC self-employment income",
    sub: "against national accounts, country average, 2015",
    share: 53,
  },
];

export const surveyGapSources =
  "Sources. US SNAP: our calculation from the 2026 CPS ASEC and USDA FNS state data. US pensions: Meyer, Mittag, Wu, Tatarka and Langetieg (2026), BFI Working Paper 2026-118, Table 4. GB: DWP (2026), Family Resources Survey transformation, Table 5.1. EU: Eurostat (2018), comparison of micro and macro approaches to household income, 2015 data, EU and EFTA countries except Norway.";

export const needs = [
  {
    title: "Every input the rules read",
    text: "Taxes and benefits depend on incomes by source, assets, housing costs, childcare and disability. A missing input silently zeroes a programme.",
  },
  {
    title: "Realistic joint distributions",
    text: "Incomes, assets and household structure drawn together, so a reform reaches the right households.",
  },
  {
    title: "Totals that match official statistics",
    text: "Weights fitted to published totals: tax records, benefit caseloads and spending, population.",
  },
  {
    title: "Local areas from one file",
    text: "States and districts, or constituencies and local authorities, as subsets of one consistent file.",
  },
  {
    title: "Reproducible releases",
    text: "Pinned sources and code, with manifests and diagnostics published for each release.",
  },
  {
    title: "Shareable where possible",
    text: "Built from public data where possible. Files derived from licensed surveys stay under those licences.",
  },
];

export const microcosmFacts = [
  {
    label: "United States",
    text: "The default dataset in policyengine.py, PolicyEngine's Python package",
  },
  {
    label: "United Kingdom",
    text: "The default since policyengine.py 6.10.0 (21 October 2026), with a national and a local-area file",
  },
  {
    label: "Belgium",
    text: "A prototype built by transfer from US households (August 2026)",
  },
  {
    label: "Open",
    text: "Code under the MIT licence; each release publishes its manifests and calibration diagnostics",
  },
];

export const frameEntities = [
  { name: "Person", text: "age, sex, incomes, hours, disability, education" },
  { name: "Benefit unit, tax unit", text: "built from the people's relationships" },
  { name: "Household", text: "tenure, housing costs, location, weight" },
];

export const frameProperties = [
  {
    title: "Typed weights",
    text: "Design, importance and calibrated weights are separate kinds.",
  },
  {
    title: "Provenance",
    text: "Each record keeps the survey and household it came from.",
  },
  {
    title: "Explicit links",
    text: "People, units and households are linked by ids, checked at each stage.",
  },
];

export const frameOperators = [
  { name: "Impute", text: "adds columns, drawn from conditional distributions" },
  { name: "Calibrate", text: "changes weights, and nothing else" },
  { name: "Select", text: "chooses which records ship" },
  { name: "Simulate", text: "a rules engine computes taxes and benefits" },
  { name: "Evaluate", text: "scores the file against held-out evidence" },
];

export type Strategy = {
  number: string;
  name: string;
  question: string;
  text: string;
  status: string;
  page: Link;
  paper: Link;
};

export const strategies: Strategy[] = [
  {
    number: "01",
    name: "Support",
    question: "Which records exist?",
    text: "Survey records, completed by chained, regime-gated quantile regression forests.",
    status: "Preprint",
    page: links.support,
    paper: links.imputationPaper,
  },
  {
    number: "02",
    name: "Calibration",
    question: "Do the totals match?",
    text: "Gradient descent against thousands of targets, with a capped loss and a bound on each weight.",
    status: "Paper plan",
    page: links.calibration,
    paper: links.calibrationPaper,
  },
  {
    number: "03",
    name: "Sparsity",
    question: "Which records ship?",
    text: "L0 gates choose a fixed number of records, then the kept records' weights are refitted.",
    status: "Preprint",
    page: links.sparsity,
    paper: links.sparsityPaper,
  },
  {
    number: "04",
    name: "Evaluation",
    question: "Is the file any good?",
    text: "Scores any candidate file on held-out survey records, kept apart from the fit to totals.",
    status: "Harness in use",
    page: links.evaluation,
    paper: links.evaluationPaper,
  },
  {
    number: "05",
    name: "Composition",
    question: "How do the steps interact?",
    text: "What running imputation and calibration on the same file does to it.",
    status: "Design document",
    page: links.composition,
    paper: links.compositionPaper,
  },
  {
    number: "06",
    name: "Dynamics",
    question: "How do households change?",
    text: "An open dynamic microsimulation of US Social Security, tested blind against DYNASIM3.",
    status: "Working paper",
    page: links.dynamics,
    paper: links.dynamicsPaper,
  },
];

export const applications = [
  {
    name: "Anywhere",
    text: "Open US households reweighted to another country's totals: the Belgian file in part 5.",
    status: "Paper in progress",
    href: links.anywhere.href,
  },
  {
    name: "Firms",
    text: "Synthetic UK firms calibrated to HMRC and ONS totals, to study the VAT registration threshold.",
    status: "Preprint",
    href: links.firmsPaper.href,
  },
];

export const sharedPackages = [
  { name: "microcosm-frame", text: "The frame, engine-neutral concepts and transfer rules" },
  { name: "microcosm-fit", text: "Weighted, regime-gated quantile regression forests" },
  { name: "microcosm-calibrate", text: "Calibration and L0 selection" },
  { name: "microcosm-build", text: "The stage graph, release gates and assembly" },
  { name: "microcosm-data", text: "The release registry" },
  { name: "microcosm-diagnostics", text: "Calibration diagnostics for every target" },
];

export const countryDeclarations = [
  "Its sources and their vintages, pinned by version and checksum",
  "Its spine survey and donor surveys",
  "How its rules engine's inputs map to the shared concepts",
  "Its calibration targets, chosen from published facts",
  "Its geography and its release gates",
];

export const countries = [
  { name: "United States", engine: "policyengine-us", kind: "Survey build" },
  { name: "United Kingdom", engine: "policyengine-uk", kind: "Survey build" },
  { name: "Belgium", engine: "Axiom rulespec-be and EUROMOD", kind: "Transfer build" },
  { name: "New Zealand", engine: "Axiom", kind: "Transfer build, in development" },
];

export const pipelineStages = [
  {
    title: "Harmonise",
    sources: ["Survey microdata", "Official statistics"],
    adds: "Declared concepts, units, periods and vintages",
  },
  {
    title: "Build the support",
    sources: ["Spine survey", "Donor surveys"],
    adds: "Add records, and impute what the spine survey lacks",
  },
  {
    title: "Choose targets",
    sources: ["Published totals, as Chronicle facts"],
    adds: "Each record's contribution, computed by the rules engine",
  },
  {
    title: "Calibrate",
    sources: ["Targets"],
    adds: "Fit the weights to thousands of totals at once",
  },
  {
    title: "Select",
    sources: ["A record budget"],
    adds: "Keep the records that matter, then refit",
  },
  {
    title: "Check and release",
    sources: ["Held-out surveys", "The previous release"],
    adds: "Gates, diagnostics and manifests",
  },
];

export const conceptGroups = [
  "Source lineage",
  "Demography",
  "Relationships",
  "Labour income",
  "Capital income",
  "Pensions",
  "Hours and weeks worked",
  "Disability and education",
  "Financial wealth",
  "Housing",
  "Take-up",
];

export const conceptDeclares = [
  { name: "Unit", text: "years, currency, hours per week, a category…" },
  { name: "Period", text: "an annual flow, a state on a date, or a usual rate" },
  { name: "Price level", text: "nominal, with the index family that moves it across years" },
  { name: "Provenance", text: "observed, derived, or generated by Microcosm" },
  { name: "Transfer rule", text: "carry, map by quantile, or drop" },
];

export const sourceRules = [
  "A source manifest pins each file the build may read, by version and checksum.",
  "Each survey declares its universe and how its variables map to the concepts.",
  "Definitions follow international standards where they exist: the Canberra Group Handbook for income, ISCED 2011 for education.",
];

export type Lane = {
  country: string;
  spine: [string, string];
  added: [string, string];
  donors: [string, string][];
  output: string;
};

export const supportLanes: Lane[] = [
  {
    country: "United States",
    spine: ["CPS ASEC", "incomes, benefits and household structure"],
    added: ["ACS households", "the spine of the local-area file, given CPS incomes and benefits"],
    donors: [
      ["IRS public use file", "tax detail"],
      ["SCF", "wealth and debts"],
      ["SIPP", "tips, vehicles"],
      ["CPS-ORG", "hourly wages"],
      ["MEPS-IC", "employer premiums"],
    ],
    output: "National and local-area files",
  },
  {
    country: "United Kingdom",
    spine: ["FRS 2024–25", "people, benefit units and households"],
    added: ["SPI 2022–23 copies", "taxpayer incomes and capital gains; high-value homes split in six"],
    donors: [
      ["WAS", "property, financial and pension wealth"],
      ["LCFS", "spending by category"],
      ["NTS", "bus use"],
      ["ETB", "VAT and public services"],
    ],
    output: "National and local-area files",
  },
];

export const imputationSteps = [
  {
    title: "Shared predictors",
    text: "Variables both surveys hold: age, sex, income, household composition, tenure, region.",
  },
  {
    title: "Regime gate",
    text: "A classifier fitted on weighted records draws whether the value is zero, positive or negative.",
  },
  {
    title: "Quantile draw",
    text: "A quantile regression forest draws the amount at a random point of its conditional distribution.",
  },
  {
    title: "Chain",
    text: "The next variable conditions on those already drawn, so related variables stay related.",
  },
];

// The imputation paper's abstract and conclusion (imputation-paper main at
// 4b2e074), as published at microcosm.institute/support/paper.
export const imputationEvidence = [
  {
    label: "Survey weights",
    value: "4.3–6.1×",
    text: "worse fit of the net-worth distribution when the same forests ignore the weights (SCF 2022 and 2025). The imputed 99th percentile rises to 1.8–2.3 times the held-out survey's.",
    limit: false,
  },
  {
    label: "Regime gates",
    value: "0.6 vs 7.2",
    text: "percentage points of error in the share of CPS records with no dividend income, with the gates and with the gates switched off.",
    limit: false,
  },
  {
    label: "Related variables",
    value: "4.9–5.8",
    text: "points of classifier AUC lost when four balance-sheet components are imputed independently. Imposing net worth = assets − debts recovers them.",
    limit: false,
  },
  {
    label: "A limit",
    value: "23–37%",
    text: "below the held-out survey's: the forests' imputed 99th percentile of net worth, across the two SCF waves.",
    limit: true,
  },
];

export const donorRows = {
  us: [
    { source: "IRS public use file", adds: "Capital gains, dividends, interest, deductions, pass-through income" },
    { source: "CPS ASEC to ACS", adds: "Incomes, benefits, health cover and expenses for ACS households" },
    { source: "SCF 2022", adds: "Wealth: accounts, stocks, debts, net worth" },
    { source: "SIPP", adds: "Tips in tipped jobs; vehicles" },
    { source: "CPS-ORG", adds: "Hourly wage, paid-hourly status, union cover" },
    { source: "MEPS-IC; ACS", adds: "Employer health premiums; rent" },
  ],
  uk: [
    { source: "SPI 2022–23", adds: "Incomes for added copies of FRS households; landlords' mortgage interest" },
    { source: "WAS round 8", adds: "Property, financial and pension wealth; debts" },
    { source: "LCFS 2024–25", adds: "Spending by category, for indirect taxes and energy" },
    { source: "NTS", adds: "Bus use" },
    { source: "ETB; NHS tables", adds: "VAT; use of public services" },
    { source: "HMRC rental statistics; HM Land Registry", adds: "Landlords' rental receipts; home values in England and Wales" },
  ],
};

export const factAnatomy = {
  id: "usda_snap.fy2024.state_benefits.wro.ca.total_benefits",
  rows: [
    { field: "Publisher", value: "USDA Food and Nutrition Service, SNAP state data" },
    { field: "Period", value: "Federal fiscal year 2024" },
    { field: "Geography", value: "California" },
    { field: "Measure", value: "Total SNAP benefits paid, in dollars" },
    { field: "Model side", value: "SNAP for each household, computed by policyengine-us after take-up" },
  ],
};

export const targetRule = {
  admin: {
    taxBenefit: "Target: tax returns, benefit caseloads and payments",
    raw: "Target: population, households, employment",
  },
  survey: {
    taxBenefit: "Never a target, nor anything built on it, such as poverty rates: comparators only",
    raw: "Target where no administrative source covers it: population by area",
  },
};

export const calibrationPoints = [
  {
    title: "Gradient descent on log weights",
    text: "Adam fits thousands of targets jointly. Working on log weights keeps every weight positive.",
  },
  {
    title: "A capped relative error",
    text: "Each target's error is capped, so one target the records cannot reach cannot dominate the fit.",
  },
  {
    title: "Balanced target weights",
    text: "Budgets stop any group of targets dominating: an equal share for each family of statistics (UK) or for counts and amounts (US). Larger counts weigh more, by the square root of their size.",
  },
  {
    title: "A hard bound on each weight",
    text: "No weight may exceed R times its starting weight: 5 in the US release, 10 in the UK and Belgian releases.",
  },
  {
    title: "Weights only",
    text: "Calibration never writes a target value into a record.",
  },
];

// L0 paper, Table 5 (Microcosm commit 558e46c1; pooled CPS ASEC support,
// 2024), as published at microcosm.institute/sparsity.
export const l0Arms = [
  { label: "L0 selection, then refit", records: "57,240", loss: 4.74, best: true },
  { label: "Dense calibration, all records", records: "337,704", loss: 5.07, best: false },
  { label: "Random sample, then reweight", records: "57,240", loss: 7.55, best: false },
  { label: "L0 gates, no refit", records: "57,240", loss: 9.86, best: false },
  { label: "Random sample, scaled, no refit", records: "57,240", loss: 24.24, best: false },
];

export const harnessMetrics = [
  { name: "Energy distance", text: "how far apart the two joint distributions are" },
  { name: "Coverage", text: "whether the file covers the survey's records, and only them" },
  { name: "Classifier AUC", text: "whether a classifier tells the two apart; 0.5 means it cannot" },
  { name: "Tail block", text: "upper quantiles, which the other three can miss" },
];

export const releaseGates = [
  {
    title: "Fit to targets",
    text: "Every national target within 25% of its official value, unless a reviewed exclusion names it.",
  },
  {
    title: "Head to head",
    text: "A national release must fit a shared set of official statistics better than the previous default dataset.",
  },
  {
    title: "Input drift",
    text: "A release stops if an input's weighted total moves beyond a reviewed tolerance from a pinned reference.",
  },
  {
    title: "Weight concentration",
    text: "Local file: no weight above 100 times the median, and an effective sample size of at least 1% of records.",
  },
  {
    title: "Local support",
    text: "Each constituency and local authority needs at least 50 records, 50 source households and an effective sample size of 50.",
  },
];

export const releaseOutputs = [
  "The data files, versioned",
  "Build and release manifests: sources, code and settings",
  "Calibration diagnostics for every target",
  "A pin in policyengine.py, so users get the certified build",
];

export type TargetRow = { family: string; source: string; count: number };

// Counts from the public calibration dashboard's API, read 9 December 2026:
// US release of 15 September 2026, 5,659 targets.
export const usTargets: TargetRow[] = [
  {
    family: "Income tax returns",
    source: "IRS Statistics of Income: income items by state and AGI band; EITC by AGI and children",
    count: 4182,
  },
  { family: "Population", source: "Census Bureau: by state and age", count: 936 },
  { family: "Medicaid and CHIP", source: "CMS: enrolment by state", count: 135 },
  {
    family: "Social Security and SSI",
    source: "SSA: payments; SSI recipients and payments by state and age",
    count: 111,
  },
  { family: "SNAP", source: "USDA: households and benefits by state", count: 104 },
  { family: "ACA Marketplace", source: "CMS: enrolment and premium tax credits by state", count: 102 },
  { family: "State income tax", source: "Census Bureau: collections by state", count: 44 },
  { family: "TANF", source: "HHS: cash assistance by state", count: 23 },
  { family: "Tax expenditures", source: "Joint Committee on Taxation", count: 11 },
  {
    family: "Other national totals",
    source: "CBO, BEA, Federal Reserve, CMS Medicare, LIHEAP",
    count: 11,
  },
];

// UK release of 22 November 2026 (the policyengine.py default), 1,536 national
// targets: counts of published statistics by theme. UK figures stay at the
// level of the whole file, which is built from UK Data Service surveys: any
// new UK figure needs a statistical disclosure check before it goes in.
export const ukTargets: TargetRow[] = [
  { family: "Income and income tax", source: "HMRC: SPI tables, income tax liabilities", count: 652 },
  { family: "Population and households", source: "ONS", count: 201 },
  { family: "Employment", source: "ONS", count: 160 },
  {
    family: "Universal Credit",
    source: "DWP: caseloads, two-child limit, benefit cap",
    count: 135,
  },
  { family: "Capital gains", source: "HMRC", count: 105 },
  {
    family: "Pensions and disability benefits",
    source: "DWP; Department for Communities, Northern Ireland",
    count: 102,
  },
  { family: "Council tax", source: "MHCLG, Welsh and Scottish Governments", count: 101 },
  { family: "Education and student loans", source: "DfE, Student Loans Company, ISC", count: 21 },
  {
    family: "Other HMRC totals",
    source: "Child Benefit, benefits in kind, salary sacrifice, Tax-Free Childcare",
    count: 19,
  },
  { family: "Transport", source: "DfT and the devolved governments", count: 18 },
  { family: "Public finances", source: "OBR", count: 16 },
  { family: "Other", source: "ONS land and consumer trends; Scottish social security", count: 6 },
];

export const usFacts = [
  { value: "57,240", label: "households in the national file; 48,096 with a non-zero weight" },
  { value: "5,659", label: "calibration targets" },
  { value: "95.7%", label: "of targets within 10% of their official value" },
  { value: "5×", label: "bound on each weight, relative to its starting weight" },
];

export const ukFacts = [
  { value: "78,450", label: "household records in the national file" },
  { value: "1,536", label: "national calibration targets" },
  { value: "98.8%", label: "of targets within 10% of their official value" },
  { value: "10×", label: "bound on each weight, relative to its starting weight" },
];

export const dashboardFeatures = [
  { title: "Every release", text: "Any published build, or a staging candidate before it ships." },
  {
    title: "Overview",
    text: "Weighted target error, number of targets, share within 10%, households with weight.",
  },
  {
    title: "Calibration map",
    text: "Targets grouped by programme or geography, coloured by median error.",
  },
  {
    title: "Beyond the fit",
    text: "Validation, comparisons across datasets, the pipeline and a variable lookup.",
  },
];

export const ladder = [
  {
    rung: "1",
    title: "Reweight a fixed support",
    text: "Every household stays as observed; only its weight changes.",
    status: "Belgium today",
  },
  {
    rung: "2",
    title: "Add imputed variables",
    text: "Impute what the target country's rules need and the support lacks.",
    status: "Next",
  },
  {
    rung: "3",
    title: "Replace the support",
    text: "A fully adapted generative model, or a Belgian donor pool.",
    status: "Planned",
  },
];

export const distances = [
  { place: "US congressional district", role: "Same country, same institutions", status: "In use" },
  { place: "United Kingdom", role: "Held-out test against UK survey records", status: "Measured" },
  { place: "Belgium", role: "Deployment, with no Belgian microdata", status: "Prototype" },
];

export const transferSteps = [
  {
    title: "Support",
    text: "57,240 households from Microcosm's US file, built from public-use surveys",
  },
  {
    title: "Belgian rules",
    text: "Axiom's Belgian rules and EUROMOD (BE 2025) compute taxes and contributions for every household",
  },
  {
    title: "Targets",
    text: "254 Belgian statistics, from Statbel to the JRC's EUROMOD country report",
  },
  {
    title: "Calibrate",
    text: "Weights fitted to the targets, none above 10 times its start",
  },
  {
    title: "Release",
    text: "A 2025 population, with diagnostics on the calibration dashboard",
  },
];

export const transferNext = [
  { rule: "Carry", text: "keep facts that mean the same everywhere: age, sex, hours worked" },
  {
    rule: "Map by quantile",
    text: "convert currency through a declared bridge, then move each income source onto Belgium's published distribution by rank",
  },
  { rule: "Drop", text: "remove US programme receipts; Belgian rules compute Belgian programmes" },
];

export const beTargets: TargetRow[] = [
  {
    family: "Personal income tax",
    source: "Statbel: declarations and taxable income in 101 income classes; tax by decile; declarations by type",
    count: 223,
  },
  { family: "Population", source: "Statbel: by region, sex and age", count: 18 },
  { family: "Federal Planning Bureau totals", source: "Federal Planning Bureau", count: 4 },
  { family: "EUROMOD validation totals", source: "JRC: EUROMOD Country Report Belgium 2025", count: 4 },
  { family: "Eurostat totals", source: "Eurostat, including income tax", count: 3 },
  { family: "Employee contributions", source: "ONSS", count: 1 },
  { family: "Pension recipients", source: "Federal Pensions Service", count: 1 },
];

export const engineChecks = [
  {
    value: "€643",
    label: "apart on €20.9 billion",
    text: "Employee social contributions before the work-bonus reduction, computed by both engines on the same households (2 July).",
  },
  {
    value: "3 cents",
    label: "a year at most",
    text: "The largest difference in ordinary employee contributions on any of the pilot's 78,479 worker records (6 July).",
  },
  {
    value: "€1.82bn vs €2.96bn",
    label: "work-bonus reductions",
    text: "Between €25,000 and €50,000 of pay, where the work bonus phases out, Axiom's reductions against EUROMOD's (3 July).",
  },
];

export const protocolLegs = [
  {
    title: "United Kingdom: the held-out test",
    text: "The same transfer, fitted to UK totals, is scored against FRS records the fit never saw, through four survey views (the sets of variables each survey observes). On the latest run, two of the four views remain clearly distinct from the FRS: what reweighting alone cannot fix. The scoring also caught a missing income stream that had zeroed State Pensions in the transferred file.",
    status: "Three runs",
    dashed: false,
  },
  {
    title: "Belgium: the deployment",
    text: "No Belgian household microdata is held out. The evidence comes from the fit to Belgian totals and from two rules engines run on the same households.",
    status: "Prototype",
    dashed: false,
  },
  {
    title: "Data custodians: an evaluation pack",
    text: "A pack fixed before any run (the file, the harness and its scoring settings) runs inside a custodian's environment against restricted microdata. Only a four-metric scorecard comes back; no microdata crosses. The UK test was its dress rehearsal.",
    status: "Specified, not yet run",
    dashed: true,
  },
];

export const discussion = [
  {
    title: "Sources",
    text: "Which surveys and registers feed your input data, and how are variables EU-SILC lacks added?",
  },
  {
    title: "Totals",
    text: "Do you adjust weights or incomes to administrative or national-accounts totals? Which ones?",
  },
  {
    title: "Under-reporting",
    text: "How do you treat incomes and benefits that surveys under-report?",
  },
  {
    title: "Checks",
    text: "Which checks do you run on the input data, and which do you publish?",
  },
  {
    title: "Working together",
    text: "Could an evaluation pack run in a secure environment on EU-SILC or national microdata? Could shared targets for EU countries live in one open store?",
  },
];

export const resources: { group: string; items: (Link & { note: string })[] }[] = [
  {
    group: "Papers",
    items: [
      {
        label: "Weight-aware imputation for policy microsimulation",
        note: "Preprint",
        href: links.imputationPaper.href,
      },
      {
        label: "L0 regularization for subnational microsimulation calibration",
        note: "Preprint",
        href: links.sparsityPaper.href,
      },
      {
        label: "Gradient-descent survey calibration vs. classical calibration, at scale",
        note: "Paper plan",
        href: links.calibrationPaper.href,
      },
      {
        label: "Microcosm Dynamics: an open, scored dynamic microsimulation model",
        note: "Working paper",
        href: links.dynamicsPaper.href,
      },
      { label: "Every paper", note: "microcosm.institute/papers", href: links.papers.href },
    ],
  },
  {
    group: "Methods",
    items: [
      { label: "Microcosm", note: "microcosm.institute", href: links.site.href },
      { label: "UK methodology", note: "Sources, targets, gates", href: links.ukMethodology.href },
      { label: "Open microsimulation anywhere", note: "The transfer method", href: links.anywhere.href },
      { label: "Concepts and transfer rules", note: "Design record", href: links.concepts.href },
      { label: "From facts to targets", note: "US procedure", href: links.factToTarget.href },
    ],
  },
  {
    group: "Code and data",
    items: [
      { label: "Microcosm", note: "MIT licence", href: links.github.href },
      { label: "Chronicle", note: "Published facts", href: links.chronicle.href },
      { label: "Calibration dashboard", note: "Every target, every release", href: links.dashboard.href },
      { label: "popdgp", note: "The evaluation harness", href: links.popdgp.href },
      { label: "US releases", note: "Hugging Face", href: links.usReleases.href },
    ],
  },
];
