import type { ReactNode } from "react";
import {
  IconAlertTriangle,
  IconBabyCarriage,
  IconBolt,
  IconBuildingEstate,
  IconBuildingCommunity,
  IconCalculator,
  IconChartBar,
  IconChartHistogram,
  IconCircleCheck,
  IconDatabase,
  IconFileCode,
  IconFlag,
  IconGitCompare,
  IconListCheck,
  IconNotes,
  IconShieldCheck,
  IconUsersGroup,
  IconWorldShare,
  IconClipboardCheck,
  IconScale,
  IconStack2,
  IconUsers,
  IconReceiptTax,
  IconTarget,
  IconTool,
  IconTrendingDown,
  IconTrendingUp,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconWorld,
} from "@tabler/icons-react";
import Image from "@/components/core/BasePathImage";
import Slide from "@/components/core/Slide";
import CoverSlide from "@/components/layout/CoverSlide";
import SlideHeader from "@/components/layout/SlideHeader";
import SlideTitle from "@/components/layout/SlideTitle";
import { speakers } from "@/lib/speakers";
import {
  comparisons,
  dashboardUrl,
  publications,
  sources,
  type Publication,
  type Source,
} from "../content";
import DashboardEmbed from "./DashboardEmbed";
import styles from "./deck.module.css";

const agenda = [
  {
    title: "The Scottish Budget 2027-28",
    text: "The dashboard, four analyses and how they compare with official figures",
  },
  {
    title: "Property income in Scotland",
    text: "What you told us in November, and what has changed in the data since",
  },
  {
    title: "Scotland's microdata",
    text: "Sample size, pooling FRS years, new Scottish data and checking the fit",
  },
  {
    title: "Council Tax Reduction",
    text: "What we simulate in Scotland, England and Wales",
  },
  {
    title: "Axiom and benchmarking",
    text: "Rules encoded from legislation, and how a government can run its own checks against them",
  },
  {
    title: "Next steps",
    text: "Tools for benchmarking data, simulations and policy scoring",
  },
];

const sections = agenda.map((item, i) => `${i + 1} · ${item.title}`);

function ExternalLink({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`pointer-events-auto hover:underline ${className}`}
    >
      {children}
    </a>
  );
}

function Frame({
  section,
  title,
  subtitle,
  children,
  center = false,
  presenter,
}: {
  section?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  references?: Source[];
  center?: boolean;
  /** Who presents this slide, shown beside the section label. */
  presenter?: string;
}) {
  return (
    <Slide className={styles.deck}>
      <div className="flex h-full flex-col">
        <SlideHeader>
          {section && (
            <p className="mb-2 text-base font-semibold uppercase tracking-wide text-pe-teal">
              {section}
              {presenter && (
                <span className="ml-3 normal-case tracking-normal text-gray-500">
                  · {presenter}
                </span>
              )}
            </p>
          )}
          <SlideTitle>{title}</SlideTitle>
          {subtitle && (
            <p className="mt-3 text-xl leading-relaxed text-gray-600">{subtitle}</p>
          )}
        </SlideHeader>
        {center ? <div className={styles.centerBody}>{children}</div> : children}
      </div>
    </Slide>
  );
}

function SectionSlide({ part }: { part: number }) {
  const item = agenda[part - 1];
  return (
    <Slide className={styles.deck}>
      <div className="flex h-full flex-col justify-center">
        <p className="mb-3 text-base font-bold uppercase tracking-[0.16em] text-pe-teal">
          Part {part} of {agenda.length}
        </p>
        <h1 className="font-display text-6xl font-bold leading-tight tracking-tight text-pe-dark">
          {item.title}
        </h1>
        <div className="accent-bar mt-6 w-32" />
        <p className="mt-6 max-w-4xl text-2xl leading-snug text-gray-600">{item.text}</p>
      </div>
    </Slide>
  );
}

/** A card with a teal left border: a heading and a few short lines. */
// ---------------------------------------------------------------- opening

export function TitleSlide() {
  return (
    <CoverSlide
      title="Scottish Budget analysis and recent developments in Scotland's data and model"
      subtitle="Presentation for Scottish Government"
      contentClassName={`pt-28 ${styles.titleCover}`}
      event=""
      date="9 December 2026"
      speakers={[
        { ...speakers["vahid-ahmadi"], title: "Research Associate, PolicyEngine" },
        { ...speakers["max-ghenis"], title: "CEO, PolicyEngine" },
        {
          ...speakers["maria-juaristi"],
          name: "María Juaristi",
          title: "Research Associate, PolicyEngine",
        },
      ]}
    />
  );
}

export function AgendaSlide() {
  return (
    <Frame title="Today">
      <div className={styles.agenda}>
        {agenda.map((item, index) => (
          <div key={item.title} className={styles.agendaRow}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ---------------------------------------------------- 1 · Scottish Budget

export const BudgetSectionSlide = () => <SectionSlide part={1} />;

export function DashboardSlide() {
  return (
    <Frame
      section={sections[0]}
      title="The Scottish Budget 2027-28 dashboard"
      subtitle="Live: costs, effects by income and age, a household calculator and the pre-measures forecast"
    >
      <DashboardEmbed
        href={dashboardUrl}
        title="PolicyEngine Scottish Budget 2027-28 dashboard"
        views={[
          { label: "Policies", query: "?tab=policies" },
          { label: "Population impact", query: "?tab=dashboard" },
          { label: "Household calculator", query: "?tab=household" },
          { label: "Pre-measures forecast", query: "?tab=outlook" },
          { label: "Methodology", query: "?tab=methodology" },
        ]}
      />
    </Frame>
  );
}

function PublicationCard({ item }: { item: Publication }) {
  return (
    <ExternalLink
      href={item.href}
      className="group block overflow-hidden border border-gray-200 bg-white hover:no-underline"
    >
      <Image
        src={item.image}
        alt={item.alt}
        width={1200}
        height={800}
        className={`${styles.cover} w-full object-cover`}
      />
      <div className="border-l-4 border-pe-teal p-4">
        <p className="text-sm text-gray-500">{item.date}</p>
        <h2 className="mt-1 text-xl font-semibold leading-snug text-pe-dark group-hover:underline">
          {item.title}
        </h2>
        <p className="mt-2 text-base leading-snug text-gray-600">{item.finding}</p>
      </div>
    </ExternalLink>
  );
}

export function PublicationsSlide() {
  return (
    <Frame
      section={sections[0]}
      title="Four analyses, published on 4 December"
      references={[sources.research]}
    >
      <div className="grid grid-cols-4 gap-6">
        {publications.map((item) => (
          <PublicationCard key={item.href} item={item} />
        ))}
      </div>
    </Frame>
  );
}

const comparisonIcons = {
  tax: IconReceiptTax,
  property: IconBuildingEstate,
  baby: IconBabyCarriage,
  energy: IconBolt,
} as const;

export function ComparisonSlide() {
  return (
    <Frame
      section={sections[0]}
      title="Our estimates beside the official ones"
      subtitle="Where they differ is where comparing models would help most"
      center
      references={[sources.dashboard, sources.method, sources.budgetPr]}
    >
      <div className="grid grid-cols-2 gap-6">
        {comparisons.map((row) => {
          const Icon = comparisonIcons[row.icon];
          return (
            <div
              key={row.measure}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
                  <Icon size={30} stroke={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xl font-semibold leading-snug text-pe-dark">
                    {row.measure}
                  </h2>
                  <span className="mt-1 inline-block rounded-full bg-gray-100 px-3 py-0.5 text-sm font-medium text-gray-600">
                    {row.year}
                  </span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-pe-teal/10 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-pe-teal">
                    PolicyEngine
                  </p>
                  <p className="mt-1 text-4xl font-bold text-pe-teal">{row.ours}</p>
                  {row.oursDetail && (
                    <p className="mt-1 text-base text-gray-600">{row.oursDetail}</p>
                  )}
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                    {row.officialSource}
                  </p>
                  <p className="mt-1 text-4xl font-bold text-pe-dark">{row.official}</p>
                  {row.officialDetail && (
                    <p className="mt-1 text-base text-gray-600">{row.officialDetail}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

// --------------------------------------------------- 2 · Property income

export const PropertySectionSlide = () => <SectionSlide part={2} />;

type IconRow = { Icon: typeof IconTarget; text: ReactNode };

function IconList({ rows, tone }: { rows: IconRow[]; tone: "teal" | "gray" }) {
  return (
    <ul className="mt-5 space-y-4">
      {rows.map(({ Icon, text }, i) => (
        <li key={i} className="flex items-start gap-4">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone === "teal" ? "bg-pe-teal/10 text-pe-teal" : "bg-gray-100 text-gray-600"}`}
          >
            <Icon size={24} stroke={1.8} aria-hidden="true" />
          </span>
          <span className="pt-2 text-xl leading-snug text-gray-700">{text}</span>
        </li>
      ))}
    </ul>
  );
}

export function PropertyFeedbackSlide() {
  return (
    <Frame
      section={sections[1]}
      title="Property income: what you found, and what we have changed"
      center
      references={[sources.mc1872, sources.mc1327, sources.method]}
    >
      <div className="grid grid-cols-2 gap-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            What you found · 16 November
          </p>
          <IconList
            tone="gray"
            rows={[
              {
                Icon: IconTrendingUp,
                text: "Too many higher earners with property income: £40k–£49,999 and over £90k",
              },
              {
                Icon: IconTrendingDown,
                text: "Too few lower earners: £20k–£24,999 and £30k–£34,999",
              },
              { Icon: IconCircleCheck, text: "Our costing of a 1p rate change looked about right" },
              {
                Icon: IconChartBar,
                text: "HMRC's public survey file (SPI) matches your outturn reasonably well",
              },
            ]}
          />
        </div>
        <div className="rounded-2xl border-l-4 border-pe-teal bg-white p-7 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-pe-teal">
            What we have changed
          </p>
          <p className="mt-3 text-base text-gray-600">Scottish net property income, 2027-28</p>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-pe-teal/10 p-4">
              <p className="text-sm text-gray-600">PolicyEngine</p>
              <p className="text-4xl font-bold text-pe-teal">£1.62bn</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-600">Scottish Fiscal Commission</p>
              <p className="text-4xl font-bold text-pe-dark">£1.66bn</p>
            </div>
          </div>
          <IconList
            tone="teal"
            rows={[
              {
                Icon: IconTarget,
                text: (
                  <>
                    <strong>Fixed: the Scottish total.</strong>{" "}
                    We now match your factsheet: 4.5% of taxpayers have property income,
                    and it is 1.2% of their income
                  </>
                ),
              },
              {
                Icon: IconAlertTriangle,
                text: (
                  <>
                    <strong>Still open: the split by income.</strong>{" "}
                    No published table gives it for Scotland, so we haven&apos;t targeted
                    or re-checked the bands you flagged
                  </>
                ),
              },
              {
                Icon: IconTool,
                text: (
                  <>
                    <strong>Next:</strong>{" "}
                    the data behind your factsheet&apos;s Figure 2 would let us target
                    Scotland&apos;s split by income
                  </>
                ),
              },
            ]}
          />
        </div>
      </div>
    </Frame>
  );
}

const propertySteps = [
  {
    Icon: IconScale,
    ref: "#1145",
    title: "SPI property income binds unscaled",
    points: [
      "HMRC's net property income by income band now a target: £33.6bn at 2025",
      "No ×1.9 uplift of profit, unlike the Enhanced FRS we showed in October",
      "Landlords' receipts and finance costs now separate inputs",
    ],
  },
  {
    Icon: IconClipboardCheck,
    ref: "#1535",
    title: "Scottish rental statistics added as checks",
    points: [
      "HMRC's 2024-25 Scottish rental receipts and expenses added",
      "Held out of calibration",
      "So they stay an independent check on the data",
    ],
  },
  {
    Icon: IconTarget,
    ref: "#1872",
    title: "A Scottish property income total",
    points: [
      "Built from the shares in your factsheet of 3 December",
      "Targets for 2025: about 144,000 taxpayers with about £1.5bn of property income",
      "Before this, our Scottish total was about 1.6 times the Commission's",
    ],
  },
];

export function PropertyDataSlide() {
  return (
    <Frame
      section={sections[1]}
      title="Property income in Microcosm since October"
      center
      references={[sources.mc1145, sources.mc1535, sources.mc1872]}
    >
      <div className="grid grid-cols-3 gap-6">
        {propertySteps.map(({ Icon, ref, title, points }, i) => (
          <div
            key={ref}
            className="relative rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
                <Icon size={30} stroke={1.8} aria-hidden="true" />
              </span>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                Step {i + 1} · Microcosm {ref}
              </span>
            </div>
            <h2 className="mt-5 text-2xl font-semibold leading-snug text-pe-dark">{title}</h2>
            <ul className="mt-3 space-y-2 text-lg leading-snug text-gray-600">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <IconCircleCheck
                    size={20}
                    stroke={1.8}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-pe-teal"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ------------------------------------------------------ 3 · Microdata

export const DataSectionSlide = () => <SectionSlide part={3} />;

function StatCard({
  Icon,
  label,
  stat,
  statNote,
  rows,
}: {
  Icon: typeof IconTarget;
  label: string;
  stat: string;
  statNote: string;
  rows: ReactNode[];
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
          <Icon size={26} stroke={1.8} aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-semibold text-pe-dark">{label}</h2>
      </div>
      <div className="mt-4 rounded-xl bg-pe-teal/10 px-4 py-3">
        <p className="text-4xl font-bold text-pe-teal">{stat}</p>
        <p className="text-base text-gray-600">{statNote}</p>
      </div>
      <ul className="mt-4 space-y-2 text-lg leading-snug text-gray-700">
        {rows.map((row, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-pe-teal">•</span>
            <span>{row}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SampleSlide() {
  return (
    <Frame
      section={sections[2]}
      title="Scotland in the data: small samples, and how pooling helps"
      center
      references={[sources.mc1838, sources.mc1765, sources.mc1307, sources.mc1550, sources.mc1305]}
    >
      <div className="grid grid-cols-3 gap-6">
        <StatCard
          Icon={IconUsers}
          label="Today's national release"
          stat="1,684"
          statNote="Scottish FRS households, as 7,198 records"
          rows={[
            "1,429 of them have an income taxpayer",
            "The UK: 16,288 households as 78,450 records",
            "Fine for Scotland-wide totals; thin for small groups such as under-ones",
          ]}
        />
        <StatCard
          Icon={IconStack2}
          label="Pooling FRS years"
          stat="About 5,400"
          statNote="Scottish households in three FRS years, against about 1,700"
          rows={[
            "Open change, for the local-area line first (#1838)",
            "The national line may follow with two or three years (#1765)",
            "The same three years your Budget distributional analysis pools",
          ]}
        />
        <StatCard
          Icon={IconTarget}
          label="New Scottish data"
          stat="£3.39bn"
          statNote="Council tax bills levelled to your 2024-25 total (#1550)"
          rows={[
            "Private rents in 18 Broad Rental Market Areas, on the local-area release (#1305)",
            "HMRC's Scottish income tax outturn held out as a check",
            "Not yet: Adult Disability Payment and Carer Support Payment",
          ]}
        />
      </div>
    </Frame>
  );
}

export function DiagnosticsSlide() {
  return (
    <Frame
      section={sections[2]}
      title="Checking the fit to official statistics"
      subtitle="The live calibration dashboard: every target, the model's value and the gap. On the 3 December release, Breakdown → Geography → Scotland shows Scotland's 74 targets"
    >
      <DashboardEmbed
        href={sources.diagnostics.href}
        title="Microcosm UK calibration diagnostics"
      />
    </Frame>
  );
}

// ---------------------------------------------- 4 · Council Tax Reduction

export const CtrSectionSlide = () => <SectionSlide part={4} />;

type CoverageStatus = "full" | "partial" | "reference";

const statusStyle: Record<CoverageStatus, { label: string; badge: string; border: string }> = {
  full: { label: "Simulated", badge: "bg-pe-teal/10 text-pe-teal", border: "border-pe-teal" },
  partial: { label: "Partly simulated", badge: "bg-amber-100 text-amber-800", border: "border-amber-400" },
  reference: { label: "Rules encoded", badge: "bg-gray-100 text-gray-600", border: "border-gray-300" },
};

const ctrCoverage: {
  Icon: typeof IconTarget;
  title: string;
  status: CoverageStatus;
  rows: string[];
  gap?: string;
}[] = [
  {
    Icon: IconFlag,
    title: "Scotland",
    status: "full",
    rows: [
      "Working age under SSI 2021/249 and pension age under SSI 2012/319",
      "Maximum support, the 20% taper, capital and tariff income, and allowances and premiums",
      "Earnings and childcare disregards, non-dependant deductions and Universal Credit claimants",
    ],
    gap: "Not yet modelled: the band E to H relief in regulation 79(2)",
  },
  {
    Icon: IconBuildingCommunity,
    title: "Wales and England",
    status: "partial",
    rows: [
      "Wales and English pensioners: national schemes, fully simulated",
      "English working age: each council sets its own scheme",
      "Five councils' schemes are simulated",
    ],
    gap: "Other English councils: we use the amount reported in the survey",
  },
  {
    Icon: IconFileCode,
    title: "Axiom's rule files",
    status: "reference",
    rows: [
      "Working-age schemes encoded for 100 of England's 296 councils",
      "Scottish regulations encoded section by section",
    ],
    gap: "The full Scottish award is still to be assembled (#442)",
  },
];

export function CtrCoverageSlide() {
  return (
    <Frame
      section={sections[3]}
      title="Council Tax Reduction: what we simulate"
      center
      references={[
        sources.ctrCore,
        sources.ctrParameters,
        sources.ssi2021,
        sources.ssi2012,
        sources.rulespecUk,
        sources.rulespecScotland,
      ]}
    >
      <div className="grid grid-cols-3 gap-6">
        {ctrCoverage.map(({ Icon, title, status, rows, gap }) => {
          const st = statusStyle[status];
          return (
            <div
              key={title}
              className={`rounded-2xl border-t-4 ${st.border} bg-white p-7 shadow-sm`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
                  <Icon size={30} stroke={1.8} aria-hidden="true" />
                </span>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${st.badge}`}>
                  {st.label}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-pe-dark">{title}</h2>
              <ul className="mt-3 space-y-3 text-lg leading-snug text-gray-700">
                {rows.map((row) => (
                  <li key={row} className="flex gap-3">
                    <IconCircleCheck
                      size={22}
                      stroke={1.8}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-pe-teal"
                    />
                    <span>{row}</span>
                  </li>
                ))}
                {gap && (
                  <li className="flex gap-3 text-gray-600">
                    <IconAlertTriangle
                      size={22}
                      stroke={1.8}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <span>{gap}</span>
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

// ------------------------------------------------ 5 · Axiom (Max)

export const AxiomSectionSlide = () => <SectionSlide part={5} />;

// Encode, verify, publish: Max's framing of Axiom (IARIW 2026 deck).
const axiomVerbs = [
  {
    Icon: IconFileCode,
    verb: "Encode",
    text: "Legislation into open rule files. Every value cites its provision and carries its effective dates.",
  },
  {
    Icon: IconShieldCheck,
    verb: "Verify",
    text: "Deterministic checks, then cross-checks against other engines such as PolicyEngine.",
  },
  {
    Icon: IconWorldShare,
    verb: "Publish",
    text: "Source text, encoding and validation record in one place, for any model to use.",
  },
];

const benchmarkSteps = [
  {
    Icon: IconUsersGroup,
    title: "Agree the cases",
    text: "Test households covering the rules you care about: Scottish income tax, CTR, Scottish Child Payment",
  },
  {
    Icon: IconGitCompare,
    title: "Run both models",
    text: "Your model and PolicyEngine or Axiom on the same cases, on a schedule or before each costing",
  },
  {
    Icon: IconListCheck,
    title: "Investigate every difference",
    text: "A gap above a threshold is traced to the provision that decides it, using Axiom's citations",
  },
  {
    Icon: IconNotes,
    title: "Record what's explained",
    text: "Known differences are written down with the law behind them, so a new gap stands out",
  },
];

export function AxiomSlide() {
  return (
    <Frame
      section={sections[4]}
      presenter="Max"
      title="Axiom: rules as code, for benchmarking any model"
      center
      references={[sources.rulespecUk, sources.landfall]}
    >
      <div className="grid grid-cols-3 gap-4">
        {axiomVerbs.map(({ Icon, verb, text }) => (
          <div
            key={verb}
            className="flex items-start gap-4 rounded-2xl bg-pe-dark p-5 text-white"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Icon size={26} stroke={1.8} aria-hidden="true" />
            </span>
            <div>
              <p className="text-2xl font-semibold">{verb}</p>
              <p className="mt-1 text-base leading-snug text-white/85">{text}</p>
            </div>
          </div>
        ))}
      </div>
      <h2 className="mb-3 mt-7 text-2xl font-semibold text-pe-dark">
        How a government can build it into its own benchmarking
      </h2>
      <div className="grid grid-cols-4 gap-4">
        {benchmarkSteps.map(({ Icon, title, text }, i) => (
          <div
            key={title}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
                <Icon size={24} stroke={1.8} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-pe-teal">Step {i + 1}</span>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-pe-dark">{title}</h3>
            <p className="mt-1 text-base leading-snug text-gray-600">{text}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ------------------------------------------------------- 6 · Next steps

const nextSteps = [
  {
    Icon: IconDatabase,
    title: "Data",
    text: "Check our microdata against yours",
    rows: [
      "Open calibration diagnostics",
      "Your statistics as targets or checks",
      "Compare distributions you can see",
    ],
  },
  {
    Icon: IconCalculator,
    title: "Simulations",
    text: "Run the same households in both models",
    rows: [
      "Our API and open Python package",
      "Shared test households",
      "Axiom to trace differences to the law",
    ],
  },
  {
    Icon: IconChartHistogram,
    title: "Policy scoring",
    text: "Score options beside your costings",
    rows: [
      "Revenue, distribution and poverty in one run",
      "Dashboards for new measures",
      "Side-by-side results",
    ],
  },
];

export function NextStepsSlide() {
  return (
    <Frame
      section={sections[5]}
      title="Next steps: tools for benchmarking together"
      center
    >
      <div className="grid grid-cols-3 gap-6">
        {nextSteps.map(({ Icon, title, text, rows }) => (
          <div
            key={title}
            className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pe-teal/10 text-pe-teal">
              <Icon size={30} stroke={1.8} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-pe-dark">{title}</h2>
            <p className="mt-1 text-lg font-medium text-pe-teal">{text}</p>
            <ul className="mt-4 space-y-3 text-lg leading-snug text-gray-700">
              {rows.map((row) => (
                <li key={row} className="flex gap-3">
                  <IconCircleCheck
                    size={22}
                    stroke={1.8}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-pe-teal"
                  />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const contacts = [
  { label: "policyengine.org/uk/research", url: sources.research.href, Icon: IconWorld },
  { label: "hello@policyengine.org", url: "mailto:hello@policyengine.org", Icon: IconMail },
  { label: "github.com/PolicyEngine", url: "https://github.com/PolicyEngine", Icon: IconBrandGithub },
  {
    label: "linkedin.com/company/thepolicyengine",
    url: "https://www.linkedin.com/company/thepolicyengine",
    Icon: IconBrandLinkedin,
  },
];

export function ClosingSlide() {
  return (
    <Slide isEnd>
      <h1 className="font-display text-6xl font-bold mb-12 text-center">Thank you</h1>
      <div className="grid w-full max-w-5xl grid-cols-2 gap-5">
        {contacts.map(({ label, url, Icon }) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 transition-colors hover:bg-white/20"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-pe-teal">
              <Icon size={24} stroke={1.8} aria-hidden="true" />
            </span>
            <span className="text-lg font-medium">{label}</span>
          </a>
        ))}
      </div>
    </Slide>
  );
}
