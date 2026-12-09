import type { ReactNode } from "react";
import {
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
    text: "Sample size, pooling FRS years, new Scottish targets and checking the fit",
  },
  {
    title: "Council Tax Reduction",
    text: "What we simulate in Scotland, England and Wales, and what we found checking it",
  },
  {
    title: "Axiom and benchmarking",
    text: "Rules encoded from legislation, and how a government can run its own checks against them",
  },
  {
    title: "Next steps",
    text: "Where working together would help most",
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

function SourceLine({ items }: { items: Source[] }) {
  return (
    <div className="absolute bottom-24 left-16 right-16 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
      <span>Sources</span>
      {items.map((item) => (
        <ExternalLink key={item.href} href={item.href}>
          {item.label}
        </ExternalLink>
      ))}
    </div>
  );
}

function Frame({
  section,
  title,
  subtitle,
  children,
  references = [],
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
      {references.length > 0 && <SourceLine items={references} />}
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
function Card({
  title,
  items,
  tone = "teal",
}: {
  title: string;
  items: ReactNode[];
  tone?: "teal" | "gray";
}) {
  return (
    <div
      className={`border-l-4 bg-white p-6 shadow-sm ${tone === "teal" ? "border-pe-teal" : "border-gray-300"}`}
    >
      <h2 className="text-2xl font-semibold text-pe-dark">{title}</h2>
      <ul className="mt-3 space-y-2 text-lg leading-snug text-gray-700">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-pe-teal">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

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

export function ComparisonSlide() {
  return (
    <Frame
      section={sections[0]}
      title="Our estimates beside the official ones"
      subtitle="Where they differ is where comparing models would help most"
      center
      references={[sources.dashboard, sources.method, sources.budgetPr]}
    >
      <table className="w-full text-left text-xl">
        <thead>
          <tr className="border-b-2 border-pe-teal text-base uppercase tracking-wide text-gray-500">
            <th className="py-3 pr-6 font-semibold">Measure</th>
            <th className="py-3 pr-6 font-semibold">PolicyEngine</th>
            <th className="py-3 pr-6 font-semibold">Official</th>
            <th className="py-3 font-semibold">Source</th>
          </tr>
        </thead>
        <tbody>
          {comparisons.map((row) => (
            <tr key={row.measure} className="border-b border-gray-200">
              <td className="py-4 pr-6 text-pe-dark">{row.measure}</td>
              <td className="py-4 pr-6 font-semibold text-pe-teal">{row.ours}</td>
              <td className="py-4 pr-6 text-gray-700">{row.official}</td>
              <td className="py-4 text-base text-gray-500">{row.officialSource}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.finePrint}>
        policyengine 6.22.0 (policyengine-uk 2.179.2) on the certified Microcosm UK
        release. The Budget&apos;s measures are applied as reforms: in policyengine-uk
        they are switches that are off at baseline (#2984).
      </p>
    </Frame>
  );
}

// --------------------------------------------------- 2 · Property income

export const PropertySectionSlide = () => <SectionSlide part={2} />;

export function PropertyFeedbackSlide() {
  return (
    <Frame
      section={sections[1]}
      title="What you told us in November, and what we did"
      center
      references={[sources.mc1872, sources.mc1327, sources.method]}
    >
      <div className="grid grid-cols-2 gap-8">
        <Card
          tone="gray"
          title="Your comparison with outturn (16 November)"
          items={[
            "Too many higher-income taxpayers with property income (£40k–£49,999 and £90k+)",
            "Too few lower-income ones (£20k–£24,999 and £30k–£34,999)",
            "The illustrative 1p costing looked about right",
            "The SPI Public Use Tape distribution matches outturn reasonably well",
          ]}
        />
        <Card
          title="Since then"
          items={[
            "We now calibrate a Scottish total: taxpayers with property income and their amount (Microcosm #1872)",
            <>
              The Budget dashboard&apos;s build gives <strong>£1.62bn</strong> in 2027-28,
              against the Fiscal Commission&apos;s <strong>£1,664m</strong>
            </>,
            "No published table gives Scottish counts by income band, so the banded shape is not yet fixed",
            "A draft tool estimates the 2023-24 Scottish split by income band (#1327)",
          ]}
        />
      </div>
    </Frame>
  );
}

const propertySteps = [
  {
    date: "12 Oct",
    ref: "#1145",
    title: "SPI property income binds unscaled",
    text: "The 13 SPI net property income rows by income band are matched as published (£33.6bn for 2025). The old ×1.9 scaling of rents is gone. Landlords' receipts and finance costs become separate inputs.",
  },
  {
    date: "7 Nov",
    ref: "#1535",
    title: "Scottish rental statistics added as checks",
    text: "HMRC's 2024-25 Scottish receipts and expenses are measured but held out of the fit, to stay independent checks.",
  },
  {
    date: "7 Dec",
    ref: "#1872",
    title: "A Scottish property income total",
    text: "From your factsheet of 3 December applied to SPI Table 3.11: 144,331 taxpayers and £1,524m for 2025, in their own target family. Before this, Scottish property income was about 1.6 times the Commission's figure.",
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
      <div className="space-y-5">
        {propertySteps.map((step) => (
          <div
            key={step.ref}
            className="grid grid-cols-[14%_1fr] gap-8 border-b border-gray-200 pb-4"
          >
            <div>
              <p className="text-xl font-semibold text-pe-teal">{step.date}</p>
              <p className="text-base text-gray-500">Microcosm {step.ref}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-pe-dark">{step.title}</h2>
              <p className="mt-1 text-xl leading-relaxed text-gray-600">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.status}>
        Council maps stay hidden on the dashboard: the local-area file is not yet
        calibrated to property income by council.
      </p>
    </Frame>
  );
}

// ------------------------------------------------------ 3 · Microdata

export const DataSectionSlide = () => <SectionSlide part={3} />;

export function SampleSlide() {
  return (
    <Frame
      section={sections[2]}
      title="Scotland in the data: small samples, and how pooling helps"
      center
      references={[sources.mc1838, sources.mc1765, sources.mc1307, sources.mc1550, sources.mc1305]}
    >
      <div className="grid grid-cols-3 gap-6">
        <Card
          title="Today's national release"
          items={[
            <>
              <strong>1,684</strong> Scottish FRS households (1,429 with an income
              taxpayer), as 7,198 records
            </>,
            "The UK: 16,288 households as 78,450 records",
            "Fine for Scotland-wide totals; thin for small groups such as under-ones or pensioners near the Pension Credit line",
          ]}
        />
        <Card
          title="Pooling FRS years"
          items={[
            "An open change pools FRS 2022-23 to 2024-25 for the local-area line: 58,087 households against 16,288 (#1838)",
            "The national line may move to two or three years soon after (#1765)",
            "A three-year pool, as you use, would make our comparisons like for like",
          ]}
        />
        <Card
          title="New Scottish targets"
          items={[
            "Rents by Broad Rental Market Area (#1305)",
            "Council tax bills levelled to £3.39bn; HMRC's Scottish income tax outturn held out as a check (#1550)",
            "Not yet: Adult Disability Payment and Carer Support Payment, where the data hold about a third fewer recipients than the caseload",
          ]}
        />
      </div>
      <p className={styles.tableNote}>
        The local-area build (150,000 households, with an Output Area, council and
        constituency for each) is now certified for the bundle&apos;s regional route
        (#1307).
      </p>
    </Frame>
  );
}

export function DiagnosticsSlide() {
  return (
    <Frame
      section={sections[2]}
      title="Checking the fit to official statistics"
      subtitle="The live calibration dashboard. Next, a geography filter to show Scotland's targets within the UK view"
    >
      <div className="mb-3 flex items-center justify-between gap-6 text-base text-gray-600">
        <p>Every target, the model&apos;s value and the gap.</p>
        <ExternalLink
          href={sources.diagnostics.href}
          className="shrink-0 font-semibold text-pe-teal"
        >
          Open the live dashboard ↗
        </ExternalLink>
      </div>
      <iframe
        src={sources.diagnostics.href}
        title="Microcosm UK calibration diagnostics"
        loading="lazy"
        className={`${styles.diagnosticsEmbed} pointer-events-auto`}
      />
    </Frame>
  );
}

// ---------------------------------------------- 4 · Council Tax Reduction

export const CtrSectionSlide = () => <SectionSlide part={4} />;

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
        <Card
          title="Scotland: simulated in full"
          items={[
            "Working age under SSI 2021/249; pension age under SSI 2012/319",
            "Maximum support, the 20% taper, capital and tariff income, allowances and premiums, earnings and childcare disregards, non-dependant deductions, Universal Credit",
            "Not yet: the band E to H relief in reg 79(2), and a second adult rebate",
          ]}
        />
        <Card
          title="Wales and England"
          items={[
            "Wales and English pension-age claimants: national schemes, simulated",
            "English working age: each council sets its own scheme; 5 are simulated, the rest use the survey's reported amount",
          ]}
        />
        <Card
          tone="gray"
          title="Axiom's rule files"
          items={[
            "100 English councils' working-age schemes encoded, of 296",
            "Scottish regulations encoded section by section; the full Scottish award is still to be assembled (#442)",
          ]}
        />
      </div>
    </Frame>
  );
}

export function CtrFindingSlide() {
  return (
    <Frame
      section={sections[3]}
      title="What checking turns up: the Pension Tax Allowance and pensioner CTR"
      center
      references={[sources.ptaIssue, sources.ptaFix]}
    >
      <div className="grid grid-cols-[1.3fr_1fr] gap-10">
        <div className="space-y-4 text-xl leading-relaxed text-gray-700">
          <p>
            Pensioner CTR deducts a notional tax on counted income. Counted income
            leaves out savings interest, so for someone on the full new State Pension
            with a little interest, the notional tax got the full Pension Tax Allowance,
            which they don&apos;t actually receive.
          </p>
          <p>
            Their real income tax doesn&apos;t change, but CTR fell. The count of
            households worse off under the allowance was inflated as a result.
          </p>
          <p className="text-lg text-gray-500">
            We found it while re-running our Pension Tax Allowance analysis. The fix is open (#3013).
          </p>
        </div>
        <div className="border-l-4 border-pe-teal bg-white p-6 shadow-sm">
          <p className="text-base uppercase tracking-wide text-gray-500">
            Example: aged 68, State Pension £13,036, interest £600, council tax £2,000
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-base text-gray-500">CTR without the allowance</p>
              <p className="text-4xl font-bold text-pe-dark">£1,983</p>
            </div>
            <div>
              <p className="text-base text-gray-500">CTR with it</p>
              <p className="text-4xl font-bold text-pe-teal">£1,965</p>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ------------------------------------------------ 5 · Axiom (Max)

export const AxiomSectionSlide = () => <SectionSlide part={5} />;

const benchmarkSteps = [
  {
    title: "Agree the cases",
    text: "A shared set of test households covering the rules you care about: Scottish income tax, CTR, Scottish Child Payment",
  },
  {
    title: "Run both models",
    text: "Your model and PolicyEngine or Axiom on the same cases, on a schedule or before each costing",
  },
  {
    title: "Investigate every difference",
    text: "A gap above a threshold (say £1) is traced to the provision that decides it, using Axiom's citations",
  },
  {
    title: "Record what's explained",
    text: "Known differences are written down with the law behind them, so a new gap stands out",
  },
];

export function AxiomSlide() {
  return (
    <Frame
      section={sections[4]}
      presenter="Max"
      title="Axiom: rules from legislation, for checking any model"
      center
      references={[sources.rulespecUk, sources.landfall]}
    >
      <div className="grid grid-cols-[1fr_1.6fr] gap-10">
        <Card
          title="What Axiom is"
          items={[
            "Tax and benefit rules encoded from legislation, each provision linked to its source",
            "Open, in plain rule files (rulespec-uk for the UK)",
            "PolicyEngine and other models can be tested against it",
          ]}
        />
        <div>
          <h2 className="mb-4 text-2xl font-semibold text-pe-dark">
            How a government can build it into its own benchmarking
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {benchmarkSteps.map((step, i) => (
              <div key={step.title} className="border border-gray-200 bg-white p-4">
                <p className="text-base font-semibold text-pe-teal">Step {i + 1}</p>
                <h3 className="text-xl font-semibold text-pe-dark">{step.title}</h3>
                <p className="mt-1 text-lg leading-snug text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-lg text-gray-600">
            Already done this way: Landfall, a UK personal finance tool, runs thousands
            of cases against PolicyEngine UK every night. Its run on 19 November checked
            6,619 cases with no unexplained differences.
          </p>
        </div>
      </div>
    </Frame>
  );
}

// ------------------------------------------------------- 6 · Next steps

export function NextStepsSlide() {
  return (
    <Frame
      section={sections[5]}
      title="Where working together would help most"
      center
    >
      <div className="grid grid-cols-2 gap-8">
        <Card
          title="Data"
          items={[
            "The banded shape of Scottish property income: calibrating to the SPI Public Use Tape distribution, and outputs you could check with your FRS and SPI access",
            "Moving to a three-year pooled FRS, as you use",
          ]}
        />
        <Card
          title="Rules and results"
          items={[
            "Comparing results with your model on the measures where our estimates differ",
            "The band E to H relief in Scottish CTR, and childcare cliffs",
            "A shared set of test households, run against both models",
          ]}
        />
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
