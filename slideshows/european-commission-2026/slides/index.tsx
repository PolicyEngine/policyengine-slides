import type { ReactNode } from "react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconChartDots3,
  IconGitCommit,
  IconListCheck,
  IconMail,
  IconMapPin,
  IconShare,
  IconTarget,
  IconWorld,
} from "@tabler/icons-react";
import Image from "@/components/core/BasePathImage";
import Slide from "@/components/core/Slide";
import CoverSlide from "@/components/layout/CoverSlide";
import { speakers } from "@/lib/speakers";
import {
  agenda,
  applications,
  beTargets,
  calibrationPoints,
  conceptDeclares,
  conceptGroups,
  countries,
  countryDeclarations,
  dashboardFeatures,
  discussion,
  donorRows,
  engineChecks,
  factAnatomy,
  harnessMetrics,
  imputationEvidence,
  ladder,
  links,
  microcosmFacts,
  needs,
  protocolLegs,
  releaseGates,
  releaseOutputs,
  resources,
  sharedPackages,
  sourceRules,
  strategies,
  surveyGapSources,
  targetRule,
  transferNext,
  transferSteps,
  ukFacts,
  ukTargets,
  usFacts,
  usTargets,
  type Link,
} from "../content";
import styles from "./deck.module.css";
import {
  DistanceAxis,
  FrameDiagram,
  ImputationFlow,
  L0Bars,
  MathBlock,
  PipelineGraph,
  SupportLanes,
  SurveyGapChart,
  TargetTable,
} from "./figures";

const sections = {
  why: "Part 1 · Why we build our own microdata",
  stack: "Part 2 · Microcosm, the stack",
  countries: "Part 4 · Microcosm in the US and the UK",
  belgium: "Part 5 · Belgium: a transfer dataset",
};

const step = (number: number, name: string) => `Part 3 · Step ${number} of 6 · ${name}`;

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
      onClick={(event) => event.stopPropagation()}
      className={`pointer-events-auto ${className}`}
    >
      {children}
    </a>
  );
}

function Sources({ items }: { items: Link[] }) {
  return (
    <div className={styles.sources}>
      <span className={styles.sourcesLabel}>Sources</span>
      {items.map((item) => (
        <ExternalLink key={item.href} href={item.href}>
          {item.label}
        </ExternalLink>
      ))}
    </div>
  );
}

function Frame({
  kicker,
  title,
  subtitle,
  children,
  sources = [],
  center = false,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  sources?: Link[];
  /** Centre the body in the space below the header. */
  center?: boolean;
}) {
  return (
    <Slide className={styles.deck}>
      <div className={styles.frame}>
        <header className={styles.header}>
          {kicker && <p className={styles.kicker}>{kicker}</p>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <div className={styles.accent} />
        </header>
        <div className={`${styles.body} ${center ? styles.bodyCenter : ""}`}>{children}</div>
      </div>
      {sources.length > 0 && <Sources items={sources} />}
    </Slide>
  );
}

function SectionSlide({ part, title, text }: { part: number; title: string; text: string }) {
  return (
    <Slide className={styles.deck}>
      <div className={styles.section}>
        <p className={styles.sectionPart}>
          Part {part} of {agenda.length}
        </p>
        <h1 className={styles.sectionTitle}>{title}</h1>
        <div className={styles.accent} />
        <p className={styles.sectionText}>{text}</p>
      </div>
    </Slide>
  );
}

function Screenshot({
  src,
  alt,
  width,
  height,
  href,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  href: string;
  caption: ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <ExternalLink href={href} className={styles.shot}>
        <Image src={src} alt={alt} width={width} height={height} />
      </ExternalLink>
      <figcaption className={styles.shotCaption}>{caption}</figcaption>
    </figure>
  );
}

// 1 · Opening

export function TitleSlide() {
  return (
    <CoverSlide
      title="Microcosm: how PolicyEngine builds survey microdata"
      subtitle="Meeting with the European Commission"
      contentClassName={`pt-28 ${styles.cover}`}
      event=""
      date="9 December 2026"
      speakers={[
        {
          ...speakers["maria-juaristi"],
          name: "María Juaristi",
          title: "Research Associate, PolicyEngine",
        },
        { ...speakers["max-ghenis"], title: "CEO, PolicyEngine" },
      ]}
    />
  );
}

export function AgendaSlide() {
  return (
    <Frame
      title="Agenda"
      subtitle="How we build survey microdata, step by step, then a discussion of how it compares with your approach"
    >
      <div className={`${styles.rows} ${styles.rowsCompact}`}>
        {agenda.map((item, index) => (
          <div key={item.title} className={styles.row}>
            <span>{index + 1}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
        <div className={styles.row}>
          <span>{agenda.length + 1}</span>
          <div>
            <h2>Discussion</h2>
            <p>How our approaches compare, and where we could work together</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// Part 1 · Why

export function WhySectionSlide() {
  return (
    <SectionSlide
      part={1}
      title="Why we build our own microdata"
      text="Household surveys under-report the incomes and benefits that tax-benefit rules act on, and they lack variables the rules need."
    />
  );
}

export function SurveyGapSlide() {
  return (
    <Frame
      kicker={sections.why}
      title="Surveys capture part of what administrative records show"
      subtitle="Survey estimates as a share of an administrative or national-accounts benchmark"
    >
      <div className={`${styles.split} ${styles.splitNarrow}`}>
        <div>
          <SurveyGapChart />
          <p className={styles.gapSources}>{surveyGapSources}</p>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>What follows for a model</p>
          <ul className={styles.list}>
            <li>Under-reported incomes feed straight into taxes, means tests and poverty measures.</li>
            <li>Reweighting can match a total, but it cannot add a variable the survey never asked about.</li>
            <li>
              So we combine sources: surveys for the structure of households, administrative and
              national-accounts totals for levels.
            </li>
          </ul>
        </div>
      </div>
    </Frame>
  );
}

const needIcons = [IconListCheck, IconChartDots3, IconTarget, IconMapPin, IconGitCommit, IconShare];

export function NeedsSlide() {
  return (
    <Frame
      kicker={sections.why}
      title="What a tax-benefit model needs from its data"
      subtitle="Six requirements shape every design choice in Microcosm"
    >
      <div className={styles.cards3}>
        {needs.map((need, index) => {
          const Icon = needIcons[index];
          return (
            <div key={need.title} className={styles.card}>
              <span className={styles.cardIcon}>
                <Icon size="1.3em" stroke={1.8} aria-hidden="true" />
              </span>
              <h2 className={styles.cardTitle}>{need.title}</h2>
              <p className={styles.cardText}>{need.text}</p>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

// Part 2 · The stack

export function StackSectionSlide() {
  return (
    <SectionSlide
      part={2}
      title="Microcosm, the stack"
      text="An open pipeline that works the same way in every country: one weighted frame, a few operators, and a paper for each strategy."
    />
  );
}

export function MicrocosmSlide() {
  return (
    <Frame
      kicker={sections.stack}
      title="Microcosm builds the microdata behind PolicyEngine's models"
      subtitle="It combines survey records with administrative statistics, and publishes each release with its manifests and diagnostics"
    >
      <div className={`${styles.split} ${styles.splitWide}`}>
        <div>
          <div className={styles.facts}>
            {microcosmFacts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <strong>{fact.label}</strong>
                <span>{fact.text}</span>
              </div>
            ))}
          </div>
          <div className={styles.linkRow}>
            <ExternalLink className={styles.link} href={links.site.href}>
              microcosm.institute
            </ExternalLink>
            <ExternalLink className={styles.link} href={links.papers.href}>
              Papers
            </ExternalLink>
            <ExternalLink className={styles.link} href={links.github.href}>
              Code on GitHub
            </ExternalLink>
          </div>
        </div>
        <Screenshot
          src="/images/european-commission-2026/microcosm-home.jpg"
          alt="The microcosm.institute home page"
          width={2400}
          height={1218}
          href={links.site.href}
          caption="microcosm.institute: the method, the papers and the calibration dashboard"
        />
      </div>
    </Frame>
  );
}

export function FrameSlide() {
  return (
    <Frame
      kicker={sections.stack}
      title="One frame, and operators that declare what they change"
      subtitle="Every stage reads and writes the same structure, so each change to the file is declared and checked"
      center
    >
      <FrameDiagram />
    </Frame>
  );
}

export function StrategiesSlide() {
  return (
    <Frame
      kicker={sections.stack}
      title="Six strategies, each with its own paper"
      subtitle="Each strategy answers one question about the file, and its paper tests the answer on real data"
    >
      <div className={styles.strategyGrid}>
        {strategies.map((strategy) => (
          <div key={strategy.name} className={styles.strategy}>
            <div className={styles.strategyHead}>
              <span className={styles.strategyName}>
                <span>{strategy.number}</span>
                {strategy.name}
              </span>
              <span className={styles.chip}>{strategy.status}</span>
            </div>
            <p className={styles.strategyQuestion}>{strategy.question}</p>
            <p className={styles.strategyText}>{strategy.text}</p>
            <div className={styles.strategyLinks}>
              <ExternalLink className={styles.link} href={strategy.page.href}>
                Method
              </ExternalLink>
              <ExternalLink className={styles.link} href={strategy.paper.href}>
                Paper
              </ExternalLink>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.appLabel}>Applications of the stack</p>
      <div className={styles.appStrip}>
        {applications.map((application) => (
          <ExternalLink key={application.name} href={application.href} className={styles.app}>
            <strong>{application.name}</strong>
            <span>{application.text}</span>
            <span className={`${styles.chip} ${styles.chipGray}`}>{application.status}</span>
          </ExternalLink>
        ))}
      </div>
    </Frame>
  );
}

export function CountriesSlide() {
  return (
    <Frame
      kicker={sections.stack}
      title="A shared core, and a declaration for each country"
      subtitle="The operators are shared; each country declares its sources, targets, rules engine and release gates"
    >
      <div className={styles.split}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Shared packages</p>
          <div className={styles.pkgs}>
            {sharedPackages.map((pkg) => (
              <div key={pkg.name} className={styles.pkg}>
                <code>{pkg.name}</code>
                <span>{pkg.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>What each country declares</p>
          <ul className={styles.list}>
            {countryDeclarations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.countryRow}>
        {countries.map((country) => (
          <div
            key={country.name}
            className={`${styles.country} ${country.kind.includes("development") ? styles.countryDev : ""}`}
          >
            <strong>{country.name}</strong>
            <span>{country.kind}</span>
            <span className={styles.countryEngine}>{country.engine}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// Part 3 · The pipeline

export function PipelineSectionSlide() {
  return (
    <SectionSlide
      part={3}
      title="The pipeline, step by step"
      text="Six stages, from raw sources to a released file. Each stage declares what it reads and what it changes."
    />
  );
}

export function PipelineSlide() {
  return (
    <Frame
      kicker="Part 3 · The pipeline"
      title="Six stages, from sources to a released file"
      subtitle="A build is a graph of these stages, run from pinned inputs"
      center
      sources={[links.design, links.ukMethodology]}
    >
      <PipelineGraph />
    </Frame>
  );
}

export function HarmoniseSlide() {
  return (
    <Frame
      kicker={step(1, "Harmonise")}
      title="Say what every variable means before combining sources"
      subtitle="Sources are pinned and declared; a layer of engine-neutral concepts sits underneath"
      sources={[links.concepts, links.chronicle]}
    >
      <div className={styles.split}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Sources, pinned and declared</p>
          <ul className={styles.list}>
            {sourceRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
            <li>
              Published statistics enter as facts in Chronicle, with publisher, table, period,
              geography and unit.
            </li>
          </ul>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>30 engine-neutral concepts</p>
          <div className={styles.conceptChips}>
            {conceptGroups.map((group) => (
              <span key={group} className={styles.conceptChip}>
                {group}
              </span>
            ))}
          </div>
          <div className={styles.defs}>
            {conceptDeclares.map((item) => (
              <div key={item.name} className={styles.def}>
                <strong>{item.name}</strong>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            Each rules engine (policyengine-us, policyengine-uk, Axiom) maps its inputs to the
            concepts, and a coverage report lists the inputs no concept covers.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function SupportSlide() {
  return (
    <Frame
      kicker={step(2, "Build the support")}
      title="A spine survey, added records and donor surveys"
      subtitle="The spine survey's households form the file. Added records widen it; donor surveys supply, by imputation, what the spine survey does not ask"
      center
      sources={[links.usImputation, links.ukMethodology]}
    >
      <SupportLanes />
      <p className={styles.note}>
        Imputation is statistical: no record is linked to an identifiable household in another
        survey.
      </p>
    </Frame>
  );
}

export function ImputationMethodSlide() {
  return (
    <Frame
      kicker={step(2, "Build the support")}
      title="Imputation: regime-gated, chained quantile regression forests"
      subtitle="Each variable is drawn from its distribution given what the record already holds, rather than set to an average"
      sources={[links.imputationPaper, links.usImputation]}
    >
      <ImputationFlow />
      <div className={`${styles.split} ${styles.imputationLower}`}>
        <div className={styles.weightsBand}>
          <strong>Weights</strong>
          <span>
            Survey weights enter every fit: a weighted bootstrap for the forests and weighted
            records for the gates. An unweighted fit has to be requested; it is never silent.
          </span>
        </div>
        <div className={styles.math}>
          <MathBlock tex={String.raw`\tilde y_i = \hat F^{-1}_{Y \mid X = x_i,\; R = r_i}(u_i), \qquad r_i \sim \hat P(R \mid x_i), \qquad u_i \sim \mathrm{U}(0, 1)`} />
          <p className={styles.mathNote}>
            <MathBlock inline tex="x_i" />: the record&apos;s predictors, including variables already
            drawn. <MathBlock inline tex="R" />: the regime, drawn from the gate.{" "}
            <MathBlock inline tex="u_i" />: a uniform draw, so similar records still differ.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function ImputationEvidenceSlide() {
  return (
    <Frame
      kicker={step(2, "Build the support")}
      title="What the imputation paper finds"
      subtitle="The estimator against held-out records of two waves of the Survey of Consumer Finances (SCF) and of the CPS"
      sources={[links.imputationPaper]}
    >
      <div className={styles.cards4}>
        {imputationEvidence.map((item) => (
          <div key={item.label} className={`${styles.stat} ${item.limit ? styles.statLimit : ""}`}>
            <span className={styles.statLabel}>{item.label}</span>
            <strong className={styles.statValue}>{item.value}</strong>
            <p className={styles.statText}>{item.text}</p>
          </div>
        ))}
      </div>
      <p className={styles.takeaway}>
        A hot deck, which copies values from a similar donor record, matches the forests on fit
        within a survey when it draws donors in proportion to their weights, and hot decks score
        within about one standard deviation of sampling noise of the forests on the joint
        distribution. An unconditional draw does well on marginal metrics, but a classifier tells
        it apart from held-out records: an AUC of 0.968, against 0.761 for the forests.
      </p>
      <p className={styles.note}>
        Classifier AUC: how well a classifier tells imputed records from held-out survey records.
        At 0.5 it cannot tell them apart.
      </p>
    </Frame>
  );
}

function DonorTable({ title, rows }: { title: string; rows: { source: string; adds: string }[] }) {
  return (
    <div className={styles.donorTable}>
      <div className={styles.donorHead}>{title}</div>
      {rows.map((row) => (
        <div key={row.source} className={styles.donorRow}>
          <strong>{row.source}</strong>
          <span>{row.adds}</span>
        </div>
      ))}
    </div>
  );
}

export function ImputationDonorsSlide() {
  return (
    <Frame
      kicker={step(2, "Build the support")}
      title="What each donor source adds"
      subtitle="Mostly the same estimator, fitted to each donor survey with that survey's own weights"
      sources={[links.usImputation, links.ukMethodology]}
    >
      <div className={styles.split}>
        <DonorTable title="United States" rows={donorRows.us} />
        <DonorTable title="United Kingdom" rows={donorRows.uk} />
      </div>
      <p className={styles.note}>
        UK incomes from the SPI are not drawn at random: each copied adult takes the income at the
        same rank among similar taxpayers that the adult&apos;s own income holds among similar FRS
        respondents.
      </p>
    </Frame>
  );
}

export function TargetsSlide() {
  return (
    <Frame
      kicker={step(3, "Choose targets")}
      title="Targets are published facts, with their provenance"
      subtitle="Chronicle stores each published statistic as a fact. A build chooses which facts bind, and the rules engine computes each record's contribution"
      sources={[links.chronicle, links.factToTarget, links.design]}
    >
      <div className={styles.split}>
        <div>
          <p className={styles.panelTitle}>One fact</p>
          <div className={styles.anatomy}>
            <div className={styles.anatomyHead}>{factAnatomy.id}</div>
            {factAnatomy.rows.map((row) => (
              <div key={row.field} className={styles.anatomyRow}>
                <strong>{row.field}</strong>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            A target that the records could only meet by piling weight onto a few of them does not
            bind; an exclusion register records it.
          </p>
        </div>
        <div>
          <p className={styles.panelTitle}>What may become a target</p>
          <div className={styles.ruleGrid}>
            <span />
            <span className={styles.ruleHead}>Administrative source</span>
            <span className={styles.ruleHead}>Survey source</span>
            <span className={styles.ruleSide}>Tax or benefit quantity</span>
            <span className={styles.ruleYes}>{targetRule.admin.taxBenefit}</span>
            <span className={styles.ruleNo}>{targetRule.survey.taxBenefit}</span>
            <span className={styles.ruleSide}>Any other quantity</span>
            <span className={styles.ruleYes}>{targetRule.admin.raw}</span>
            <span className={styles.ruleYes}>{targetRule.survey.raw}</span>
          </div>
          <p className={styles.note}>
            Survey-reported benefits stay out of the fit, so they remain free to test the file.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function CalibrationSlide() {
  return (
    <Frame
      kicker={step(4, "Calibrate")}
      title="Fit thousands of totals at once"
      subtitle="Gradient descent on the weights, with a capped loss and a hard bound on each weight"
      sources={[links.solver, links.calibrationPaper, links.ukMethodology]}
    >
      <div className={`${styles.split} ${styles.splitWide}`}>
        <div className={styles.equation}>
          <MathBlock
            tex={String.raw`\mathcal{L}(w) = \frac{\sum_j \omega_j \min\!\left( \left| \dfrac{\hat t_j(w) - t_j}{s_j} \right|,\; c \right)}{\sum_j \omega_j}, \qquad \hat t_j(w) = \sum_i w_i \, a_{ij}`}
          />
          <MathBlock tex={String.raw`\text{subject to}\quad 0 < w_i \le R \, w_i^{(0)}`} />
          <div className={styles.symbols}>
            <MathBlock inline tex="w_i,\ w_i^{(0)}" />
            <span>record i&apos;s weight, and its weight before calibration</span>
            <MathBlock inline tex="a_{ij}" />
            <span>record i&apos;s contribution to target j, computed by the rules engine</span>
            <MathBlock inline tex="t_j,\ s_j" />
            <span>the target&apos;s official value, and its scale (usually its size, so errors are relative)</span>
            <MathBlock inline tex="c" />
            <span>the cap on each target&apos;s error (1, or 100%, in the US release)</span>
            <MathBlock inline tex="\omega_j" />
            <span>the target&apos;s weight in the loss</span>
            <MathBlock inline tex="R" />
            <span>the bound on how far a weight may rise</span>
          </div>
        </div>
        <div className={styles.points}>
          {calibrationPoints.map((point) => (
            <div key={point.title} className={styles.point}>
              <strong>{point.title}</strong>
              <span>{point.text}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function SelectSlide() {
  return (
    <Frame
      kicker={step(5, "Select")}
      title="L0 selection: fewer records and a better fit"
      subtitle="Each candidate record gets a keep-or-drop gate, a Hard Concrete relaxation; a penalty on the number kept meets a record budget. The kept records' weights are then refitted"
      sources={[links.sparsityPaper]}
    >
      <div className={`${styles.split} ${styles.splitNarrow}`}>
        <L0Bars />
        <div className={styles.panel}>
          <p className={styles.panelTitle}>US data, 2024</p>
          <ul className={styles.list}>
            <li>
              <strong>57,240 of 337,704</strong> candidate records kept, 17%: the size of the US
              national file.
            </li>
            <li>
              The selected records fit the 32,633 targets better than dense calibration of all
              records: 4.74% against 5.07%.
            </li>
            <li>A random sample of the same size, reweighted, scores 7.55%.</li>
            <li>The UK local-area file uses the same method to keep 150,000 households.</li>
          </ul>
        </div>
      </div>
    </Frame>
  );
}

export function EvaluationSlide() {
  return (
    <Frame
      kicker={step(6, "Check and release")}
      title="Two kinds of evidence, never blended"
      subtitle="Fit to official totals and fidelity to held-out survey records are scored and reported separately"
      sources={[links.evaluation, links.popdgp, links.imputationPaper]}
    >
      <div className={styles.split}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>1 · Fit to official totals</p>
          <p className={styles.panelText}>
            Every target&apos;s error, for every release, on the calibration dashboard. The fit is
            only to administrative and other permitted totals.
          </p>
          <p className={`${styles.panelTitle} ${styles.panelTitleNext}`}>
            2 · Fidelity to held-out survey records
          </p>
          <p className={styles.panelText}>
            The population-view harness projects the file onto the variables each survey observes
            (a view) and scores it against that survey&apos;s held-out records, which the build
            never used.
          </p>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>The harness scores four blocks</p>
          <div className={styles.metrics}>
            {harnessMetrics.map((metric) => (
              <div key={metric.name} className={styles.metric}>
                <strong>{metric.name}</strong>
                <span>{metric.text}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            Each block has a sampling-noise floor: the survey&apos;s own other half, scored as if it
            were a candidate. A gap is real only if it clears the floor.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function ReleaseSlide() {
  return (
    <Frame
      kicker={step(6, "Check and release")}
      title="Gates first, then a versioned file with its manifests"
      subtitle="The UK's release gates, as an example. A failed gate stops the release unless a reviewed exclusion names the case"
      sources={[links.ukMethodology, links.usReleases]}
    >
      <div className={`${styles.split} ${styles.splitWide}`}>
        <div className={styles.gates}>
          {releaseGates.map((gate) => (
            <div key={gate.title} className={styles.gate}>
              <strong>{gate.title}</strong>
              <span>{gate.text}</span>
            </div>
          ))}
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Each release publishes</p>
          <ul className={styles.list}>
            {releaseOutputs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.note}>
            US releases are on Hugging Face. UK files derive from UK Data Service surveys, so they
            are not publicly downloadable; their methods, targets and diagnostics are public.
          </p>
        </div>
      </div>
    </Frame>
  );
}

// Part 4 · US and UK

export function CountriesSectionSlide() {
  return (
    <SectionSlide
      part={4}
      title="Microcosm in the US and the UK"
      text="Two survey builds: their sources, the totals their weights are fitted to, and how we inspect the fit."
    />
  );
}

function BuildFacts({ facts }: { facts: { value: string; label: string }[] }) {
  return (
    <div className={styles.buildFacts}>
      {facts.map((fact) => (
        <div key={fact.label} className={styles.buildFact}>
          <strong>{fact.value}</strong>
          <span>{fact.label}</span>
        </div>
      ))}
    </div>
  );
}

export function UsSlide() {
  return (
    <Frame
      kicker={sections.countries}
      title="United States: what the national file is calibrated to"
      subtitle="Release of 15 September 2026, the default in policyengine.py"
      sources={[links.dashboard, links.usReleases]}
    >
      <div className={styles.countryGrid}>
        <div>
          <BuildFacts facts={usFacts} />
          <p className={styles.buildNote}>
            <strong>Sources.</strong> CPS ASEC households, with tax detail from the IRS public use
            file, and wealth, wages and premiums from the SCF, SIPP, CPS-ORG and MEPS-IC.
          </p>
        </div>
        <TargetTable rows={usTargets} totalLabel="All targets" compact />
      </div>
    </Frame>
  );
}

export function UkSlide() {
  return (
    <Frame
      kicker={sections.countries}
      title="United Kingdom: what the national file is calibrated to"
      subtitle="Release of 22 November 2026, built from FRS 2024–25"
      sources={[links.ukMethodology, links.dashboard]}
    >
      <div className={styles.countryGrid}>
        <div>
          <BuildFacts facts={ukFacts} />
          <p className={styles.buildNote}>
            <strong>Local-area file.</strong> 15 copies of each household, each placed in a census
            Output Area in its region, then one weight per record fitted to UK, country, regional,
            constituency and local-authority targets together; 150,000 households are selected and
            refitted.
          </p>
        </div>
        <TargetTable rows={ukTargets} totalLabel="All national targets" compact />
      </div>
    </Frame>
  );
}

export function DashboardSlide() {
  return (
    <Frame
      kicker={sections.countries}
      title="The calibration dashboard: every target, every release"
      subtitle="Public at microcosm.institute/calibration/dashboard"
      sources={[links.dashboard]}
    >
      <div className={styles.dashGrid}>
        <Screenshot
          src="/images/european-commission-2026/dashboard-us.png"
          alt="The calibration dashboard's overview of the US release of 15 September 2026"
          width={2400}
          height={1370}
          href={links.dashboard.href}
          className={styles.dashShot}
          caption="US release of 15 September 2026"
        />
        <div className={styles.features}>
          {dashboardFeatures.map((feature) => (
            <div key={feature.title} className={styles.card}>
              <h2 className={styles.cardTitle}>{feature.title}</h2>
              <p className={styles.cardText}>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

// Part 5 · Belgium

export function BelgiumSectionSlide() {
  return (
    <SectionSlide
      part={5}
      title="Belgium: a transfer dataset"
      text="Where we hold no household microdata, we reweight open US households to the country's published totals, and test the method where it can be scored."
    />
  );
}

export function TransferIdeaSlide() {
  return (
    <Frame
      kicker={sections.belgium}
      title="Keep the households, change the weights"
      subtitle="Microcosm's US households are reweighted to Belgian published totals: the operation that fits a US congressional district, run at a larger distance"
      sources={[links.anywhere]}
    >
      <div className={styles.split}>
        <div>
          <p className={styles.ladderNote}>A ladder of capacity</p>
          <div className={styles.ladder}>
            {ladder.map((rung, index) => (
              <div
                key={rung.rung}
                className={`${styles.rung} ${index === 0 ? styles.rungActive : ""}`}
              >
                <span className={styles.rungNumber}>{rung.rung}</span>
                <div>
                  <strong>{rung.title}</strong>
                  <span>{rung.text}</span>
                </div>
                <span className={`${styles.chip} ${index === 0 ? "" : styles.chipGray}`}>
                  {rung.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className={styles.ladderNote}>One operator at three distances</p>
          <DistanceAxis />
          <div className={styles.caveat}>
            <strong>What reweighting cannot fix.</strong> It can only shift weight among the
            households the support holds. A household type, or a mix of incomes and benefits, that
            the US data lack cannot be recovered; the higher rungs address that.
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function TransferBuildSlide() {
  return (
    <Frame
      kicker={sections.belgium}
      title="How the Belgian file is built"
      subtitle="Release of 23 August 2026: a synthetic Belgian population for 2025. Surveys are used only to validate it"
      sources={[links.beBuild, links.concepts, links.pilotIssue]}
    >
      <div className={styles.steps}>
        {transferSteps.map((item, index) => (
          <div
            key={item.title}
            className={`${styles.step} ${index === transferSteps.length - 1 ? styles.stepLast : ""}`}
          >
            <span className={styles.flowNumber}>{index + 1}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
      <div className={`${styles.split} ${styles.transferLower}`}>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Money</p>
          <p className={styles.panelText}>
            The July 2026 pilot read US amounts as euros at par. A version converted to euros
            fitted as many of its targets within 1.8%.
          </p>
          <p className={`${styles.panelTitle} ${styles.panelTitleNext}`}>Geography</p>
          <p className={styles.panelText}>
            Calibrated by region, sex and age. Placing households in communes, in proportion to
            Statbel&apos;s registered population, is declared but not yet in a release.
          </p>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelTitle}>Next: transfer rules on the concept layer</p>
          <div className={styles.defs}>
            {transferNext.map((item) => (
              <div key={item.rule} className={styles.def}>
                <strong>{item.rule}</strong>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            Specified, with the code that reads the donor file in place; no build uses them yet. A
            transferred file holds no resident of the target country and no licensed survey record.
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function BelgiumFitSlide() {
  return (
    <Frame
      kicker={sections.belgium}
      title="The Belgian release: 254 targets, 96.1% within 10%"
      subtitle="57,240 US households, each weight bounded at 10 times its start"
      sources={[links.dashboard, links.euromodReport]}
    >
      <div className={styles.beGrid}>
        <Screenshot
          src="/images/european-commission-2026/dashboard-be.png"
          alt="The calibration dashboard's overview of the Belgian release of 23 August 2026"
          width={2400}
          height={1370}
          href={links.dashboard.href}
          className={styles.dashShot}
          caption="Calibration dashboard, Belgian release of 23 August 2026"
        />
        <TargetTable rows={beTargets} totalLabel="All targets" compact />
      </div>
    </Frame>
  );
}

export function EnginesSlide() {
  return (
    <Frame
      kicker={sections.belgium}
      title="Two rules engines on the same households"
      subtitle="Axiom's Belgian rules and EUROMOD, on the July 2026 pilot population, calibrated to 21 Belgian targets"
      sources={[links.pilotIssue, links.enginesReport, links.coupleTax]}
    >
      <div className={styles.cards3}>
        {engineChecks.map((check) => (
          <div key={check.value} className={styles.stat}>
            <span className={styles.statLabel}>{check.label}</span>
            <strong className={styles.statValue}>{check.value}</strong>
            <p className={styles.statText}>{check.text}</p>
          </div>
        ))}
      </div>
      <p className={styles.takeaway}>
        Income tax: the engines matched to the cent for test couples with one earner at €45,000
        and €60,000 a year (August 2026). Across the pilot population, their income tax did not yet
        match, in total or record by record (6 July).
      </p>
      <div className={styles.caveat}>
        <strong>Read with care.</strong> Before the work-bonus reduction, employee contributions are
        largely proportional to pay, so close agreement on the same households is close to what
        rate times base would give; the check discriminates weakly. Agreement between engines is
        evidence about the rules encodings, not about how well the data represent Belgium.
      </div>
    </Frame>
  );
}

export function ProtocolSlide() {
  return (
    <Frame
      kicker={sections.belgium}
      title="How we test a transfer"
      subtitle="A held-out test where native microdata exists, a deployment where it does not, and a pack for data custodians"
      sources={[links.anywhere, links.popdgp]}
    >
      <div className={styles.cards3}>
        {protocolLegs.map((leg) => (
          <div key={leg.title} className={`${styles.leg} ${leg.dashed ? styles.legDashed : ""}`}>
            <span className={`${styles.chip} ${leg.dashed ? styles.chipAmber : ""}`}>
              {leg.status}
            </span>
            <h2>{leg.title}</h2>
            <p>{leg.text}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// Close

export function DiscussionSlide() {
  return (
    <Frame
      kicker="Discussion"
      title="How do our approaches compare?"
      subtitle="Questions to compare how we each build input data for tax-benefit models"
    >
      <div className={`${styles.rows} ${styles.rowsCompact}`}>
        {discussion.map((item, index) => (
          <div key={item.title} className={styles.row}>
            <span>{index + 1}</span>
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

export function ResourcesSlide() {
  return (
    <Frame title="Papers, methods and code" subtitle="Every link opens in a new tab">
      <div className={styles.cards3}>
        {resources.map((group) => (
          <div key={group.group} className={styles.resourceGroup}>
            <h2>{group.group}</h2>
            <div className={styles.resourceList}>
              {group.items.map((item) => (
                <ExternalLink key={item.href} href={item.href}>
                  {item.label}
                  <span>{item.note}</span>
                </ExternalLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const contacts = [
  { label: "microcosm.institute", url: links.site.href, Icon: IconWorld },
  { label: "hello@policyengine.org", url: "mailto:hello@policyengine.org", Icon: IconMail },
  { label: "github.com/PolicyEngine/microcosm", url: links.github.href, Icon: IconBrandGithub },
  {
    label: "linkedin.com/company/thepolicyengine",
    url: "https://www.linkedin.com/company/thepolicyengine",
    Icon: IconBrandLinkedin,
  },
];

export function ClosingSlide() {
  return (
    <Slide isEnd>
      <h1 className="mb-12 text-center font-display text-6xl font-bold">Thank you</h1>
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
