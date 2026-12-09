// Links are pinned to the commits checked on 9 December 2026: microcosm main
// c32b2aae, policyengine-uk main c83449d5 (v2.182.0; the published Budget runs use
// 2.179.2 through policyengine 6.22.0) and rulespec-uk main 268bf066.
const peukCommit = "c83449d5ccca23030348dfa150a43f559e240d66";
const peuk = `https://github.com/PolicyEngine/policyengine-uk/blob/${peukCommit}`;

const mc = (n: number, kind: "pull" | "issues" = "pull") =>
  `https://github.com/PolicyEngine/microcosm/${kind}/${n}`;

export type Source = { label: string; href: string };

const research = "https://www.policyengine.org/uk/research";
const post = (slug: string) =>
  `${research}/uk-scottish-budget-2027-28-${slug}`;

export const dashboardUrl =
  "https://www.policyengine.org/uk/budgets/scottish-2027-28";

export const sources = {
  dashboard: { label: "Scottish Budget 2027-28 dashboard", href: dashboardUrl },
  dashboardRepo: {
    label: "uk-scottish-budget-2027-28",
    href: "https://github.com/PolicyEngine/uk-scottish-budget-2027-28",
  },
  research: { label: "UK research library", href: research },
  budgetPr: {
    label: "policyengine-uk #2984 (Scottish Budget 2027-28 measures)",
    href: "https://github.com/PolicyEngine/policyengine-uk/pull/2984",
  },
  ctrCore: {
    label: "policyengine-uk #1769 (national CTR core)",
    href: "https://github.com/PolicyEngine/policyengine-uk/pull/1769",
  },
  ctrParameters: {
    label: "Scottish CTR parameters",
    href: `${peuk}/policyengine_uk/parameters/gov/local_authorities/scotland/council_tax_reduction`,
  },
  ssi2021: {
    label: "SSI 2021/249",
    href: "https://www.legislation.gov.uk/ssi/2021/249/contents",
  },
  ssi2012: {
    label: "SSI 2012/319",
    href: "https://www.legislation.gov.uk/ssi/2012/319/contents",
  },
  rulespecUk: {
    label: "Axiom rulespec-uk",
    href: "https://github.com/TheAxiomFoundation/rulespec-uk",
  },
  rulespecScotland: {
    label: "rulespec-uk #442 (Scottish award, open)",
    href: "https://github.com/TheAxiomFoundation/rulespec-uk/issues/442",
  },
  mc1145: { label: "Microcosm #1145", href: mc(1145) },
  mc1535: { label: "Microcosm #1535", href: mc(1535) },
  mc1872: { label: "Microcosm #1872", href: mc(1872) },
  mc1327: { label: "Microcosm #1327 (draft)", href: mc(1327) },
  mc1838: { label: "Microcosm #1838 (open)", href: mc(1838) },
  mc1765: { label: "Microcosm #1765", href: mc(1765, "issues") },
  mc1307: { label: "Microcosm #1307", href: mc(1307) },
  mc1550: { label: "Microcosm #1550", href: mc(1550) },
  mc1305: { label: "Microcosm #1305", href: mc(1305) },
  diagnostics: {
    label: "Live UK calibration diagnostics",
    href: "https://calibration-diagnostics.vercel.app/calibration/dashboard/microcosm?country=uk",
  },
  method: {
    label: "Dashboard method note",
    href: "https://github.com/PolicyEngine/uk-scottish-budget-2027-28/blob/main/docs/METHOD.md",
  },
  landfall: {
    label: "Landfall methodology",
    href: "https://landfall.money/methodology",
  },
} satisfies Record<string, Source>;

export type Publication = {
  title: string;
  date: string;
  finding: string;
  href: string;
  image: string;
  alt: string;
};

const cover = (slug: string) =>
  `/screenshots/scottish-government-2026-12/${slug}.webp`;

// The four analyses published on 4 December 2026 (policyengine-app-v2).
export const publications: Publication[] = [
  {
    title: "Scottish income tax in 2027-28: how bills compare with the rest of the UK",
    date: "4 December 2026",
    finding:
      "We estimate 56.8% of Scottish taxpayers pay less than in the rest of the UK; the Scottish Government expects over 52%.",
    href: post("income-tax-rest-of-uk"),
    image: cover("income-tax-rest-of-uk"),
    alt: "Cover of the income tax post",
  },
  {
    title: "Scotland plans to extend the £100 energy payment beyond bands A to D",
    date: "4 December 2026",
    finding:
      "About 1.86m households at about £186m in 2026-27, including households in bands E to H on Council Tax Reduction.",
    href: post("energy-payment"),
    image: cover("energy-payment"),
    alt: "Cover of the energy payment post",
  },
  {
    title: "Scotland proposes its own income tax rates on property income",
    date: "4 December 2026",
    finding:
      "About £90m in 2027-28 before behavioural responses; the SFC estimates £83m before them and £76m after.",
    href: post("property-income-rates"),
    image: cover("property-income-rates"),
    alt: "Cover of the property income post",
  },
  {
    title: "Scottish Child Payment to be £40 a week for children under one",
    date: "4 December 2026",
    finding:
      "About 15,000 children at about £4.3m in 2027-28, against the Scottish Government's 12,000 and £3.5m.",
    href: post("scottish-child-payment"),
    image: cover("scottish-child-payment"),
    alt: "Cover of the Scottish Child Payment post",
  },
];

// Our estimates beside the official ones, as published in each post.
export type Comparison = {
  icon: "tax" | "property" | "baby" | "energy";
  measure: string;
  year: string;
  ours: string;
  oursDetail?: string;
  official: string;
  officialDetail?: string;
  officialSource: string;
};

export const comparisons: Comparison[] = [
  {
    icon: "tax",
    measure: "Taxpayers paying less income tax than in the rest of the UK",
    year: "2027-28",
    ours: "56.8%",
    official: "Over 52%",
    officialSource: "Scottish Government",
  },
  {
    icon: "property",
    measure: "Revenue from the property income rates",
    year: "2027-28",
    ours: "£90m",
    oursDetail: "before behavioural responses",
    official: "£83m",
    officialDetail: "£76m after behavioural responses",
    officialSource: "Scottish Fiscal Commission",
  },
  {
    icon: "baby",
    measure: "Scottish Child Payment at £40 a week for under-ones",
    year: "2027-28",
    ours: "£4.3m",
    oursDetail: "15,000 children",
    official: "£3.5m",
    officialDetail: "12,000 children",
    officialSource: "Scottish Government",
  },
  {
    icon: "energy",
    measure: "The £100 energy payment",
    year: "2026-27",
    ours: "1.86m",
    oursDetail: "households, costing £186m",
    official: "About 1.9m",
    officialDetail: "households",
    officialSource: "Scottish Government",
  },
];
