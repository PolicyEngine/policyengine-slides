import {
  IconAdjustmentsHorizontal,
  IconArrowsSplit,
  IconBolt,
  IconBook,
  IconBrandPython,
  IconBriefcase,
  IconBriefcaseOff,
  IconBuildingBank,
  IconBuildingCommunity,
  IconBuildingEstate,
  IconBuildingFactory2,
  IconBuildingMonument,
  IconCalculator,
  IconCalendarStats,
  IconChartBar,
  IconChartLine,
  IconCircleCheck,
  IconCode,
  IconCoins,
  IconCopy,
  IconDatabase,
  IconEye,
  IconGasStation,
  IconGitCompare,
  IconHeartHandshake,
  IconHistory,
  IconHome,
  IconKey,
  IconLockOpen,
  IconMap,
  IconMap2,
  IconMathFunction,
  IconMessageChatbot,
  IconPigMoney,
  IconPlug,
  IconProgress,
  IconReceiptTax,
  IconRefresh,
  IconRoute,
  IconScale,
  IconSchool,
  IconShoppingCart,
  IconTargetArrow,
  IconTestPipe,
  IconTrendingUp,
  IconUser,
  IconUserCheck,
  IconUsers,
  IconUsersGroup,
  IconWallet,
  IconWorld,
  type Icon,
} from "@tabler/icons-react";

export type Source = { label: string; href: string };

export const sources = {
  home: { label: "policyengine.org/uk", href: "https://www.policyengine.org/uk" },
  model: { label: "policyengine-uk", href: "https://github.com/PolicyEngine/policyengine-uk" },
  data: { label: "Microcosm", href: "https://github.com/PolicyEngine/microcosm" },
  python: { label: "policyengine.py", href: "https://github.com/PolicyEngine/policyengine.py" },
  // Ahmadi, Ghenis, Woodruff, Makarchuk and Volk (2026), Journal of Open
  // Source Software 11(125), 11115.
  joss: {
    label: "Ahmadi et al. (2026), Journal of Open Source Software",
    href: "https://doi.org/10.21105/joss.11115",
  },
  no10: {
    label: "PolicyEngine at No 10",
    href: "https://www.policyengine.org/uk/research/policyengine-10-downing-street",
  },
  // HM Treasury's algorithmic transparency record, 17 December 2024: a pilot
  // alongside IGOTM (the record gives no start date; PolicyEngine's event
  // report of 10 November 2025 gives March 2025, later than the record
  // itself, so no start date is quoted); "not
  // currently deployed"; National Insurance results close; income tax
  // comparisons "less promising".
  hmt: {
    label: "HM Treasury algorithmic transparency record, 17 December 2024",
    href: "https://www.gov.uk/algorithmic-transparency-records/hmt-modelling-policy-engine",
  },
  hansard: {
    label: "Hansard, 24 February 2026",
    href: "https://hansard.parliament.uk/Lords/2026-02-24/debates/A381F7D6-0A3C-48FD-8D9E-67751E25877A/NationalInsuranceContributions(EmployerPensionsContributions)Bill",
  },
  cps: { label: "Centre for Policy Studies, July 2023", href: "https://cps.org.uk/research/family-friendly-taxation/" },
  nef: {
    label: "New Economics Foundation, July 2026",
    href: "https://neweconomics.org/2026/07/insecure-low-quality-work-a-major-driver-of-uks-neets-and-inactivity-crisis",
  },
  niesrReview: {
    label: "NIESR, UK Living Standards Review 2025",
    href: "https://niesr.ac.uk/wp-content/uploads/2025/03/JC871-NIESR-UK-Living-Standards-Review-2025-final-version.pdf",
  },
  tpa: {
    label: "Tax Policy Associates, September 2026",
    href: "https://taxpolicy.org.uk/2026/09/10/universities-uk-national-insurance-proposal/",
  },
  // An LSE Centre for Macroeconomics discussion paper that combined
  // PolicyEngine UK with NIESR's NiGEM model (as the BIST deck cites it).
  niesr: {
    label: "Mosley and Cornforth (2023)",
    href: "https://www.lse.ac.uk/CFM/assets/pdf/CFM-Discussion-Papers-2023/CFMDP2023-16-Paper.pdf",
  },
  // Grant 1, Nuffield project page (the same address as the Autumn Budget
  // 2026 deck's "nuffield" source): "Enhancing, localising and democratising
  // tax-benefit policy analysis", £251,296, September 2024 to September
  // 2025; areas listed: childcare and public services at household level;
  // local-authority and constituency datasets; an open dashboard comparing
  // outputs with other models; an AI-capable interface; training, beta
  // testing and a symposium. Read 24 November 2026.
  nuffieldGrant1: {
    label: "Nuffield Foundation project page, grant 1",
    href: "https://www.nuffieldfoundation.org/project/enhancing-localising-and-democratising-tax-benefit-policy-analysis",
  },
  // Grant 2: "Advancing evidence-based policy with AI & tax-benefit
  // microsimulation", £300,000, from July 2026 (policyengine.org/uk/
  // supporters); Nuffield's project page gives July 2026 to June 2029.
  // Funds constituency-level Budget analysis, local Council Tax Reduction
  // variation and outreach to local journalists. Read 24 November 2026.
  supporters: { label: "PolicyEngine supporters", href: "https://www.policyengine.org/uk/supporters" },
  nuffieldGrant2: {
    label: "Nuffield Foundation project page, grant 2",
    href: "https://www.nuffieldfoundation.org/project/advancing-evidence-based-policy-with-ai-tax-benefit-microsimulation",
  },
  budgetDashboard: { label: "Autumn Budget 2026 dashboard", href: "https://policyengine.org/uk/budgets/autumn-2026" },
  // The Autumn Budget 2026 briefing (policyengine-app-v2 9cdc75a, 31
  // October 2026): the PolicyEngine against OBR table, the reasons for the
  // gaps, and the headline figures for the seven measures.
  budgetBriefing: {
    label: "Autumn Budget 2026 briefing, 31 October 2026",
    href: "https://github.com/PolicyEngine/policyengine-app-v2/blob/9cdc75a/app/src/data/posts/articles/uk-autumn-budget-2026-briefing.md",
  },
  // PolicyEngine's dashboard of the Billing me softly proposal, 5 October
  // 2026, and its analysis code at uk-energy-reforms 14bf3b0.
  energyDiscount: {
    label: "Targeted energy bill discount dashboard",
    href: "https://www.policyengine.org/uk/targeted-energy-discount",
  },
  energyCode: {
    label: "uk-energy-reforms, commit 14bf3b0",
    href: "https://github.com/PolicyEngine/uk-energy-reforms/tree/14bf3b0/analyses/rf-billing-me-softly",
  },
  lso26: {
    label: "Living Standards Outlook 2026, 10 February 2026",
    href: "https://www.resolutionfoundation.org/app/uploads/2026/02/LSO-2026.pdf",
  },
  spreadThin: {
    label: "Spread thin, 29 October 2026",
    href: "https://www.resolutionfoundation.org/publications/spread-thin/",
  },
  billingMeSoftly: {
    label: "Billing me softly, 10 August 2026",
    href: "https://www.resolutionfoundation.org/publications/billing-me-softly/",
  },
  // Scottish Government, Tackling child poverty delivery plan: forecasting
  // child poverty in Scotland, 29 March 2018, page 8: the IPPR model's
  // coverage as described then (FRS for direct taxes and benefits, LCF for
  // indirect taxes, a partial take-up algorithm since 2017 calibrated to DWP
  // and HMRC figures; council tax, LHA and disability benefits modelled
  // "with lower accuracy").
  scotGov2018: {
    label: "Scottish Government, 29 March 2018",
    href: "https://www.gov.scot/publications/tackling-child-poverty-delivery-plan-forecasting-child-poverty-scotland/pages/8/",
  },
  // UKMOD Country Report 2023-2030 (van de Ven and Popova, CeMPA working
  // paper 8/26, April 2026). Printed page = PDF page minus 1.
  ukmodReport: {
    label: "UKMOD Country Report 2023–2030, CeMPA WP 8/26",
    href: "https://www.iser.essex.ac.uk/wp-content/uploads/files/working-papers/cempa/cempa8-26.pdf",
  },
  // CeMPA's release B2026.03, 22 June 2026: input data from the 2024 wave
  // of the FRS (UK_2024_a1 single year, UK_2024_b1 three-year pooled,
  // UK_2024_d1).
  ukmodB202603: {
    label: "UKMOD release B2026.03, 22 June 2026",
    href: "https://www.microsimulation.ac.uk/about/news/2026/06/22/ukmod-b2026-03/",
  },
  // Richiardi, Collado and Popova, CeMPA working paper 7/21 (July 2021),
  // IJM page 2: the IPPR model is licensed to users, and with UKMOD "completes
  // the list of publicly available tax-benefit models for the UK". Users
  // named for UKMOD and for the IPPR model.
  cempa721: {
    label: "CeMPA working paper 7/21, July 2021",
    href: "https://www.iser.essex.ac.uk/wp-content/uploads/files/working-papers/cempa/cempa7-21.pdf",
  },
  // IPPR, 10 June 2024: a 2p cut to National Insurance, average gains for
  // working-age households in all 12 regions and nations ("Source: IPPR Tax
  // and Benefit Model" on the chart beside the list).
  ipprNics: {
    label: "IPPR, 10 June 2024: the 2p National Insurance cut",
    href: "https://www.ippr.org/media-office/national-insurance-cut-would-disproportionately-benefit-highest-earners-and-londoners-finds-ippr",
  },
  // Fraser of Allander Institute, Meeting Scotland's child poverty targets
  // (March 2025); its technical appendix: "We use the IPPR tax-benefit
  // microsimulation model (v2.7.8)".
  faiChildPoverty: {
    label: "Fraser of Allander Institute, March 2025",
    href: "https://fraserofallander.org/publications/meeting-scotlands-child-poverty-targets-modelling-and-policy-packages",
  },
  hbai: {
    label: "DWP, Households below average income, FYE 1995 to FYE 2025 (26 March 2026)",
    href: "https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025",
  },
  calibrationTargets: {
    label: "Calibration results by target, as the web app serves them",
    href: "https://app.policyengine.org/api/calibration-targets?country=uk&all=1",
  },
  plugin: { label: "policyengine-claude", href: "https://github.com/PolicyEngine/policyengine-claude" },
  // Annex II: IPPR owns the model; Manchester Metropolitan University
  // maintains it.
  scotGov2025: {
    label: "Scottish Government, 18 June 2025, annex II",
    href: "https://www.gov.scot/publications/pay-minimum-income-guarantee/pages/9/",
  },
} satisfies Record<string, Source>;

export type Tone = "built" | "muted" | "caution";
export type Tag = { label: string; tone: Tone };
const tag = (label: string, tone: Tone): Tag => ({ label, tone });

export type TileItem = { icon: Icon; title: string; text?: string; tag?: Tag };
export type StatusGroup = { tag: Tag; items: readonly TileItem[] };

export const parts = [
  { key: "built", short: "What we built" },
  { key: "results", short: "How it compares" },
  { key: "using", short: "Using it" },
  { key: "next", short: "Questions" },
  { key: "backup", short: "Backup" },
] as const;

export type PartKey = (typeof parts)[number]["key"];

// ---------- 2. The Nuffield Foundation grants ----------
// Titles, amounts and dates: "nuffieldGrant1", "nuffieldGrant2" and
// "supporters". The tiles give what exists today in the areas each grant
// names. NOTES.md says what is partial.
export const grantTiles: { grant: string; name: string; meta: string; tiles: TileItem[] }[] = [
  {
    grant: "Grant 1",
    name: "Enhancing, localising and democratising tax-benefit policy analysis",
    meta: "£251,296 · Sep 2024 to Sep 2025",
    tiles: [
      { icon: IconMap2, title: "Local-area data", text: "650 constituencies, 361 local authorities" },
      { icon: IconSchool, title: "Childcare and public services", text: "Free hours, Tax-Free Childcare, NHS and education" },
      { icon: IconGitCompare, title: "Model comparison", text: "Our Budget totals beside official estimates" },
      { icon: IconMessageChatbot, title: "AI tools", text: "A plugin that runs the model in Claude Code" },
    ],
  },
  {
    grant: "Grant 2",
    name: "Advancing evidence-based policy with AI & tax-benefit microsimulation",
    meta: "£300,000 · Jul 2026 to Jun 2029",
    tiles: [
      { icon: IconReceiptTax, title: "Budgets by constituency", text: "Autumn Budget 2026 dashboard, live" },
      { icon: IconBuildingCommunity, title: "Council Tax Reduction", text: "Local schemes, under way" },
      { icon: IconUsers, title: "Local journalists", text: "Results for each area, under way" },
    ],
  },
];

// ---------- 3. How a run works ----------
// The reform example raises the basic rate by 1p. Responses on by default:
// capital gains realisations (elasticity 1.0, Advani, Lonsdale and Summers
// 2024) and employer NI passed through to pay.
export const modelFlow = [
  {
    icon: IconScale,
    title: "The rules",
    text: "Tax and benefit law as parameters and formulas, by year",
  },
  {
    icon: IconUsers,
    title: "The households",
    text: "Microcosm UK 2024–⁠25, uprated with the OBR’s October 2026 forecast to 2031–32",
  },
  {
    icon: IconCopy,
    title: "Run twice",
    text: "Current law, then a reform: here, a basic rate of 21%",
    code: "gov.hmrc.income_tax.\u200Brates.uk[0].rate: 0.21",
  },
  {
    icon: IconChartBar,
    title: "The difference",
    text: "Exchequer cost, incomes by decile, poverty, by place",
  },
];

export const modelFootItems = [
  { icon: IconBriefcaseOff, text: "No labour-supply response by default" },
  { icon: IconTrendingUp, text: "On by default: capital gains realisations" },
  { icon: IconCoins, text: "Also on: employer NI passed through to pay" },
];

// ---------- 4. The household file ----------
// The national build of 19 December 2026 (ec078bb0), certified in
// policyengine.py 6.31.7 for policyengine-uk 3.11.1: 77,868 household
// records (policyengine.py#850) from 16,288 FRS households.
export const microcosmFlow = [
  { icon: IconUsers, owner: "FRS 2024–25", title: "Base", text: "16,288 Family Resources Survey households" },
  { icon: IconReceiptTax, owner: "HMRC SPI", title: "Top incomes", text: "Survey of Personal Incomes donors, added to copies of FRS households" },
  { icon: IconWallet, owner: "WAS, LCF, ETB, NTS", title: "Wealth and spending", text: "Imputed from four more surveys" },
  { icon: IconHeartHandshake, owner: "DWP and HMRC", title: "Take-up", text: "Claims drawn to match official caseloads and rates" },
  { icon: IconTargetArrow, owner: "Official totals", title: "Calibration", text: "Weights fitted to 1,553 targets for 2025" },
];

export const microcosmResult = {
  icon: IconDatabase,
  owner: "The result",
  title: "Microcosm UK 2024–⁠25",
  text: "77,868 household records",
};

export const microcosmFootItems = [
  { icon: IconLockOpen, text: "Open code for every step" },
  { icon: IconKey, text: "Full access to the records with UK Data Service access" },
];

export const microcosmLabel = "National build of 19 December 2026";

// ---------- 5. Results beside official statistics ----------
// Left: "calibrationTargets", read 1 January 2027; fits within 10% of target,
// grouped by the "variable" field. Right: our run on the same build
// (results/hbai-2024-25.json) beside DWP's HBAI tables 1.2b, 1.3a to 1.6a.
export const fits = [
  { label: "All targets", count: "1,545 of 1,553", share: "99%" },
  { label: "Incomes by band and region (HMRC)", count: "580 of 586", share: "99%" },
  { label: "Universal Credit", count: "106 of 106", share: "100%" },
  { label: "State Pension", count: "57 of 57", share: "100%" },
  { label: "PIP", count: "18 of 18", share: "100%" },
];

export const hbai = {
  title: "Close on relative poverty after housing costs, lower on a fixed line",
  subtitle: "Our results beside official statistics",
  rows: [
    { label: "Relative poverty after housing costs", dwp: "19.6%", pe: "19.6%" },
    { label: "Children", dwp: "27.4%", pe: "28.9%", sub: true },
    { label: "Pensioners", dwp: "13.9%", pe: "15.0%", sub: true },
    { label: "Everyone, on DWP’s fixed line", dwp: "19.6%", pe: "16.7%", sub: true },
    { label: "Relative poverty before housing costs", dwp: "15.9%", pe: "14.3%" },
    { label: "On DWP’s fixed line", dwp: "15.9%", pe: "12.4%", sub: true },
    { label: "Median income before housing costs", dwp: "£719 a week", pe: "£753 a week" },
    { label: "Gini before housing costs", dwp: "0.327", pe: "0.307" },
  ],
};
export const hbaiFoot =
  "The results are sensitive to the weights. With each survey household counted once, the fixed-line rate before housing costs is 16.0%.";
export const hbaiLabel =
  "As of 1 January 2027 · build of 19 December 2026 · policyengine.py 6.31.7, policyengine-uk 3.11.1 · HBAI of 26 March 2026";

// ---------- 6. Billing me softly ----------
// RF: Billing me softly (10 August 2026), pages
// 1, 3, 6, 7, 8 and 9, read 1 January 2027. PolicyEngine: "energyCode",
// rf_comparison.md, column "microcosm_national 2024", run 5 October 2026 on
// policyengine-uk 2.102.3. Both on FRS 2024-25 incomes, Great Britain.
export const replication = [
  { icon: IconHome, label: "Households in Great Britain", rf: "About 28m", pe: "28.3m" },
  { icon: IconUser, label: "Pass the individual test: highest taxable income below £24,000", rf: "About 40%", pe: "38%" },
  { icon: IconUsers, label: "Pass the household test: equivalised taxable income below £30,000", rf: "About 40%", pe: "36%" },
  { icon: IconChartBar, label: "Bottom four income deciles: households passing the individual test", rf: "75%", pe: "71%" },
  { icon: IconChartBar, label: "Bottom four income deciles: households passing the household test", rf: "78%", pe: "72%" },
  { icon: IconCoins, label: "£2bn shared among households passing the individual test, average", rf: "£175", pe: "£185" },
  { icon: IconUsersGroup, label: "Working-age couples with children passing only the household test", rf: "490,000", pe: "588,000" },
  { icon: IconUserCheck, label: "Pensioner families passing only the individual test", rf: "780,000", pe: "930,000" },
];
export const replicationFoot =
  "Income tests only. Adding households that qualify through benefits, our average is £160. Deciles are after housing costs; ours count people.";
export const replicationLabel = "PolicyEngine run of 5 October 2026 · policyengine-uk 2.102.3 · FRS 2024–25 incomes, Great Britain";

// ---------- 7. What is ready ----------
export const readiness: StatusGroup[] = [
  {
    tag: tag("In the web app today", "built"),
    items: [
      { icon: IconReceiptTax, title: "Budget measures", text: "Cost, deciles, winners and losers" },
      { icon: IconScale, title: "HBAI poverty", text: "Relative and absolute, BHC and AHC" },
      { icon: IconTrendingUp, title: "Years to 2031–32", text: "OBR uprating and population growth" },
      { icon: IconHome, title: "Benefit rules", text: "LHA freeze, benefit cap, two-child limit" },
      { icon: IconShoppingCart, title: "VAT and fuel duty", text: "On imputed spending" },
      { icon: IconMap, title: "Places", text: "Regions, constituencies, councils" },
    ],
  },
  {
    tag: tag("With some Python", "caution"),
    items: [
      { icon: IconChartBar, title: "Vigintiles", text: "Ranked on any income you choose" },
      { icon: IconUsers, title: "Family type and tenure", text: "Custom breakdowns" },
      { icon: IconAdjustmentsHorizontal, title: "Your own assumptions", text: "Earnings, prices and rents, set as parameters" },
      { icon: IconArrowsSplit, title: "Structural reforms", text: "New rules written as formulas" },
    ],
  },
  {
    tag: tag("To build together", "muted"),
    items: [
      { icon: IconCalendarStats, title: "Weights for future years", text: "Today: 2025’s mix, grown with population" },
      { icon: IconHeartHandshake, title: "A take-up rate for each run", text: "Today: claims can be edited in Python" },
      { icon: IconHistory, title: "An earlier-policy baseline", text: "For a Parliament’s cumulative impact" },
      { icon: IconCoins, title: "Minimum-wage floor", text: "In projected earnings" },
    ],
  },
];

// ---------- 8. Ways to run it ----------
export const routes = [
  {
    icon: IconWorld,
    title: "In the browser",
    text: "Build a reform at policyengine.org/uk and read the national report",
    needs: "Nothing to install, no data access",
  },
  {
    icon: IconMessageChatbot,
    title: "With an AI coding assistant",
    text: "Describe the analysis in plain English. The assistant writes and runs the Python, and the analyst reviews it",
    quote: "“Compare LHA rates frozen to 2029–30 with rates reset each year to local rents. Show mean income change by vigintile, after housing costs.”",
    needs: "Microcosm UK access, and a reviewer who knows the policy",
  },
  {
    icon: IconBrandPython,
    title: "In Python",
    text: "The same package, with every rule and parameter open to edit",
    code: ["pip install policyengine", "pe.uk.economic_impact_analysis(...)"],
    needs: "Microcosm UK access",
  },
];

// ---------- 9. A route to running it at RF ----------
export const adoption = [
  { icon: IconTargetArrow, title: "Compare", text: "You pick one published chart. We reproduce it and trace each difference" },
  { icon: IconRefresh, title: "Repeat", text: "One of your analysts reruns it, so you see the time it takes" },
  { icon: IconArrowsSplit, title: "Run alongside", text: "Use both models on a fiscal event" },
  { icon: IconUsers, title: "Bring it in-house", text: "Your analysts run it, with the projection steps we agree" },
];
export const adoptionRoles: { title: string; items: TileItem[] }[] = [
  {
    title: "PolicyEngine brings",
    items: [
      { icon: IconCode, title: "The runs and the code", text: "Pinned versions, and a note on each difference" },
      { icon: IconDatabase, title: "Microcosm UK data", text: "Full access with UK Data Service access" },
      { icon: IconSchool, title: "Walk-throughs and support", text: "For your analysts" },
    ],
  },
  {
    title: "RF brings",
    items: [
      { icon: IconChartLine, title: "The chart", text: "And its definitions" },
      { icon: IconEye, title: "An analyst", text: "To review and rerun it" },
      { icon: IconRefresh, title: "The published series", text: "To check results stay comparable over time" },
    ],
  },
];

// ---------- 10. Questions ----------
export const questions = [
  { icon: IconRoute, text: "Which uses of the IPPR model matter most to RF?" },
  { icon: IconCircleCheck, text: "What would you need to see before relying on PolicyEngine?" },
  { icon: IconTargetArrow, text: "Which published chart should we reproduce first?" },
  { icon: IconUsers, text: "Who would run it, and who should join the next conversation?" },
];

// ---------- 11. Closing ----------
export const closingLinks: { label: string; href: string }[] = [
  { label: "policyengine.org/uk", href: sources.home.href },
  { label: "policyengine.org/uk/budgets/autumn-2026", href: sources.budgetDashboard.href },
  { label: "policyengine.org/uk/targeted-energy-discount", href: sources.energyDiscount.href },
  { label: "doi.org/10.21105/joss.11115", href: sources.joss.href },
  { label: "vahid@policyengine.org · max@policyengine.org", href: "mailto:vahid@policyengine.org,max@policyengine.org" },
];

export const funder = {
  label: "Funded by",
  name: "Nuffield Foundation",
  logo: "/logos/funders/nuffield-foundation-white.svg",
  width: 118,
  height: 70,
  source: sources.nuffieldGrant1,
};

// ---------- Backup: who uses it ----------
export type WhoLogo = { src: string; darken?: boolean };
export type WhoUser = { icon: Icon; name: string; logo?: WhoLogo; source: Source; caption: string };
export type WhoOther = { name: string; logo: WhoLogo };

export const whoWeAre = {
  facts: [
    {
      icon: IconHeartHandshake,
      title: "A non-profit",
      text: "Free, open-source tax and benefit tools; funded in the UK by the Nuffield Foundation",
    },
    {
      icon: IconWorld,
      title: "UK and US models",
      text: "One Python package, policyengine.py",
      cite: { text: "Ahmadi et al., 2026, JOSS", source: sources.joss },
    },
    {
      icon: IconLockOpen,
      title: "Open licences",
      text: "AGPL\u20113.0 for policyengine-uk and policyengine.py; MIT for the Microcosm pipeline",
    },
  ],
  government: [
    {
      icon: IconBuildingEstate,
      name: "10 Downing Street",
      source: sources.no10,
      caption: "10 Downing Street uses PolicyEngine",
    },
    { icon: IconBuildingBank, name: "HM Treasury", source: sources.hmt, caption: "Piloted it; not deployed (record of Dec 2024)" },
    {
      icon: IconBuildingMonument,
      name: "House of Lords",
      source: sources.hansard,
      caption: "A debate cited Commons Library research using it (Feb 2026)",
    },
  ] as WhoUser[],
  // policyengine.org's users page (app-v2 website/src/data/organizations.ts,
  // UK entries with a stated use and a source), plus the CPS paper and the
  // LSE paper the BIST deck cites.
  research: [
    { icon: IconChartLine, name: "NIESR", logo: { src: "/logos/orgs/niesr.png" }, source: sources.niesrReview, caption: "UK Living Standards Review 2025" },
    { icon: IconBriefcase, name: "New Economics Foundation", logo: { src: "/logos/orgs/new-economics-foundation.png" }, source: sources.nef, caption: "Employer NI and inactivity, 2026" },
    { icon: IconReceiptTax, name: "Tax Policy Associates", logo: { src: "/logos/orgs/tax-policy-associates.svg" }, source: sources.tpa, caption: "Checked a National Insurance costing, 2026" },
    { icon: IconUsers, name: "Centre for Policy Studies", logo: { src: "/logos/orgs/centre-for-policy-studies.png" }, source: sources.cps, caption: "Family-friendly taxation, 2023" },
    { icon: IconBook, name: "Mosley and Cornforth", source: sources.niesr, caption: "LSE CFM paper, with NIESR’s NiGEM, 2023" },
  ] as WhoUser[],
  // Other UK organisations in policyengine.org's logo list (same file) that
  // have used PolicyEngine. The Digital Public Goods Alliance is
  // left off.
  others: [
    { name: "Social Market Foundation", logo: { src: "/logos/orgs/smf.png" } },
    { name: "Adam Smith Institute", logo: { src: "/logos/orgs/asi.png" } },
    { name: "WPI Economics", logo: { src: "/logos/orgs/wpi-economics.svg" } },
    { name: "Good Growth Foundation", logo: { src: "/logos/orgs/good-growth-foundation.png", darken: true } },
    { name: "Centre Think Tank", logo: { src: "/logos/orgs/centre.png" } },
    { name: "UK in a Changing Europe", logo: { src: "/logos/orgs/ukeu.svg" } },
    { name: "UBI Lab Network", logo: { src: "/logos/orgs/ubilabs.png" } },
    { name: "Citizens’ Economic Council", logo: { src: "/logos/orgs/cec.svg" } },
  ] as WhoOther[],
};

// ---------- Backup: coverage ----------
// policyengine-uk 3.35.33, 1 January 2027.
export const coverage: { icon: Icon; title: string; tag?: Tag; items: string[] }[] = [
  {
    icon: IconReceiptTax,
    title: "Taxes",
    items: [
      "Income tax with Scottish and Welsh rates, National Insurance and capital gains tax",
      "VAT; fuel duty",
      "SDLT and LBTT; council tax (Great Britain)",
    ],
  },
  {
    icon: IconHeartHandshake,
    title: "Benefits",
    items: [
      "Universal Credit, Pension Credit, Child Benefit and the benefit cap",
      "Housing Benefit; tax credits and other legacy benefits until they closed",
      "State Pension, PIP, DLA, Attendance Allowance, Carer’s Allowance",
      "Winter Fuel Payment, Scottish Child Payment",
      "England’s childcare entitlements; Tax‑Free Childcare",
    ],
  },
  {
    icon: IconProgress,
    title: "Partial",
    items: [
      "Council Tax Reduction: Scotland, Wales, English pensioners and five English working-age schemes",
      "Household Energy Payment in England, Scotland and Wales",
      "Alcohol, tobacco and gambling duties; vehicle excise duty",
    ],
  },
  {
    icon: IconBuildingFactory2,
    title: "Firms",
    tag: tag("In progress", "caution"),
    items: ["Corporation tax", "Firms as entities"],
  },
];
export const coverageFacts = [
  { icon: IconAdjustmentsHorizontal, text: "1,467 of 1,579 parameter files cite a source" },
  { icon: IconMathFunction, text: "2,019 variables" },
  { icon: IconTestPipe, text: "10,865 test cases" },
];
export const coverageLabel = "policyengine-uk 3.35.33, 1 January 2027";

// ---------- Backup: breakdowns ----------
export type Breakdown = { text: string; tag?: Tag };

export const breakdowns: { icon: Icon; title: string; items: Breakdown[] }[] = [
  {
    icon: IconChartBar,
    title: "By income",
    items: [
      { text: "Income and wealth deciles" },
      { text: "Shares gaining and losing, in five bands" },
      { text: "Gini and top shares" },
      { text: "Vigintiles and custom groups", tag: tag("Python", "caution") },
    ],
  },
  {
    icon: IconUsers,
    title: "By people",
    items: [
      { text: "HBAI poverty: absolute and relative, BHC and AHC" },
      { text: "Age and sex" },
      { text: "Household type, tenure, number of children", tag: tag("Python", "caution") },
    ],
  },
  {
    icon: IconMap,
    title: "By place",
    items: [
      { text: "12 regions and nations" },
      { text: "650 constituencies, 361 local authorities" },
      { text: "Three pooled FRS years, at least 10 survey households, 90% intervals at fixed weights" },
    ],
  },
  {
    icon: IconReceiptTax,
    title: "By programme",
    items: [{ text: "14 programme lines" }, { text: "The net Exchequer cost" }],
  },
];

// ---------- Backup: the Autumn Budget 2026 dashboard ----------
export const budgetTabs = [
  { icon: IconBuildingBank, title: "Public finances", text: "With an OBR comparison" },
  { icon: IconMap2, title: "Constituency map", text: "Every measure by constituency" },
  { icon: IconUsers, title: "Living standards, poverty", text: "By age; who gains and loses" },
  { icon: IconCalculator, title: "Household calculator", text: "Enter any household" },
  { icon: IconChartLine, title: "Pre-measures forecast", text: "Baseline before the measures" },
  { icon: IconBook, title: "Policies and methodology", text: "What is and is not modelled" },
];

export const budgetRunLabel = "policyengine 6.11.1; Microcosm build of 25 Oct 2026; OBR October 2026 forecast";

export const budgetViews = [
  { label: "Public finances", query: "?tab=dashboard" },
  { label: "Policies", query: "?tab=policies" },
  { label: "Living standards", query: "?tab=dashboard&sub=living" },
  { label: "Household calculator", query: "?tab=household" },
];

// ---------- Backup: the seven Budget costings beside official estimates ----------
// "budgetBriefing", 31 October 2026, £m.
export const budgetRows = [
  {
    measure: "Household Energy Payment",
    icon: IconBolt,
    year: "2026–27",
    pe: -1969,
    obr: -2627,
    reason: "Scope: devolved share and £100m for English councils not modelled",
    step: 1,
  },
  {
    measure: "Zero VAT on electricity",
    icon: IconPlug,
    year: "2026–27",
    pe: -840,
    obr: -734,
    reason: "Coverage: a different spending base (ONS series 10–12% lower)",
    step: 1,
  },
  {
    measure: "Fuel duty*",
    icon: IconGasStation,
    year: "2026–27",
    pe: -301,
    obr: -574,
    reason: "Household fuel only; £50m of ours is VAT. The official figure is the government’s, not the OBR’s",
    step: 1,
  },
  {
    measure: "Pension Tax Allowance, income tax only",
    icon: IconPigMoney,
    year: "2029–30",
    pe: -193,
    obr: -144,
    reason: "Not yet explained; 670,000 gainers against HMT’s 500,000 (2027–28)",
    step: 2,
  },
  {
    measure: "Property income tax",
    icon: IconHome,
    year: "2029–30",
    pe: 429,
    obr: 394,
    reason: "Behaviour: the OBR includes small responses (about £0.1bn)",
    step: 2,
  },
  {
    measure: "Trading allowance",
    icon: IconBriefcase,
    year: "2029–30",
    pe: -119,
    obr: -165,
    reason: "Behaviour and coverage: expense switching; no gross receipts in data",
    step: 2,
  },
  {
    measure: "Carer’s Allowance taper, before income tax",
    icon: IconHeartHandshake,
    year: "2031–32",
    pe: -79,
    obr: -69,
    reason: "Not yet explained",
    step: 2,
  },
];

export const budgetLabel = "As published, 31 Oct 2026: policyengine 6.11.1; Microcosm build of 25 Oct 2026";

// ---------- Backup: three UK models ----------
// IPPR cells come from published notes only, each dated: "lso26",
// "scotGov2018", "scotGov2025", "ipprNics", "faiChildPoverty", "spreadThin".
// UKMOD cells come from "ukmodReport" and "ukmodB202603".
export type CompareRow = { icon: Icon; label: string; cells: [string, string, string] };
export const compareRows: CompareRow[] = [
  { icon: IconDatabase, label: "Base survey", cells: ["FRS 2024–25", "FRS and HBAI 2024–25 (Oct 2026)", "FRS 2024–25, since June 2026"] },
  { icon: IconReceiptTax, label: "Top incomes", cells: ["SPI income donors", "HBAI incomes (Oct 2026)", "HBAI incomes, in an optional extension"] },
  { icon: IconHeartHandshake, label: "Take-up", cells: ["Drawn to DWP and HMRC figures", "Calibrated to DWP and HMRC (2018); UC 80% in LSO 2026", "Official rates by claimant type, editable"] },
  { icon: IconScale, label: "Weights", cells: ["Fitted to 1,553 targets for 2025, then grown with population", "RF reweights projection years (LSO 2026)", "FRS grossing weights, or HBAI’s in the extension"] },
  { icon: IconWallet, label: "Wealth, gains and property", cells: ["CGT, SDLT and LBTT", "Savings income from WAS, added by RF (LSO 2026)", "Financial capital for means tests"] },
  { icon: IconMap, label: "Places", cells: ["Regions, constituencies, local authorities", "Regions and nations (IPPR, 2024)", "Regions; nation and London extensions"] },
  { icon: IconWorld, label: "Interfaces", cells: ["Web app, Python, AI assistants", "Not described in the sources we read", "Windows, web tool, Python connector"] },
  { icon: IconLockOpen, label: "Licence", cells: ["Free, open source", "Licensed by IPPR, maintained at Manchester Metropolitan University", "Free; open-source software, model CC BY-NC-ND"] },
];
export const compareShortHeads = ["PolicyEngine UK", "IPPR model, as RF uses it", "UKMOD"];
