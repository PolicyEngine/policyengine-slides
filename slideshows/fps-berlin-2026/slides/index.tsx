import { Fragment, type CSSProperties, type ReactNode } from "react";
import katex from "katex";
import {
  IconArrowRight,
  IconBuildingBank,
  IconInfoCircle,
  IconMail,
  IconWorld,
  type Icon,
} from "@tabler/icons-react";
import BasePathImage from "@/components/core/BasePathImage";
import Slide from "@/components/core/Slide";
import { useSlideshowContextSafe } from "@/components/core/SlideshowContext";
import { speakers } from "@/lib/speakers";
import { whoWeAre } from "../../bist-2026/content";
import {
  poundSplit,
  benefitNote,
  absorptionVariants,
  breakEvenChips,
  breakEvens,
  buildStages,
  calibrationFacts,
  calibrationLegend,
  targetRows,
  calibrationTex,
  central,
  centralRuleTex,
  channels,
  closure,
  closurePoints,
  takeaways,
  nextSteps,
  costMovers,
  dataFacts,
  drawFacts,
  drawPoints,
  drawUses,
  exposureBuild,
  exposureExample,
  exposureWhy,
  directionPoints,
  growthDashboard,
  imputationLegend,
  imputationPoints,
  imputationTex,
  incidenceChart,
  incidenceRows,
  decompositionPoints,
  gridPoints,
  indexPoints,
  indexRows,
  jobLoss,
  marginWhy,
  margins,
  incomeGrid,
  methodFlow,
  openQuestions,
  outcomeDefs,
  parts,
  policyPoints,
  policyRows,
  scenarioChips,
  scenarioInputs,
  shockCards,
  sources,
  transitionPoints,
  transitionStats,
  transitionByDecile,
  decompositionByDecile,
  type Chip,
  type PartKey,
  type Point,
  type Stat,
} from "../content";
import DashboardEmbed from "./DashboardEmbed";
import styles from "./deck.module.css";
import fps from "./fps.module.css";

const enter = (index: number) => ({ "--i": index }) as CSSProperties;
const bodyScale = (scale: number) => ({ "--u": `calc(var(--u0) * ${scale})` }) as CSSProperties;
const columns = (count: number) => ({ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` });

function Badge({ icon: IconComponent, size }: { icon: Icon; size?: "small" | "large" }) {
  const sizeClass = size === "small" ? styles.badgeSmall : size === "large" ? styles.badgeLarge : "";
  return (
    <span className={`${styles.badge} ${sizeClass}`}>
      <IconComponent stroke={1.75} aria-hidden="true" />
    </span>
  );
}

/** The talk's five parts along the top of a slide, the current one in teal. */
function PartNav({ section }: { section: PartKey }) {
  const current = parts.findIndex((part) => part.key === section);
  return (
    <nav className={styles.partNav} aria-label="Parts of the talk">
      {parts.map((part, index) => (
        <span
          key={part.key}
          className={index === current ? styles.navCurrent : index < current ? styles.navDone : ""}
          aria-current={index === current ? "step" : undefined}
        >
          <span className={styles.navNumber}>{index + 1}</span>
          {part.short}
        </span>
      ))}
    </nav>
  );
}

function Frame({
  section,
  title,
  subtitle,
  children,
  scale = 1.2,
  fill = false,
}: {
  section?: PartKey;
  title: string;
  subtitle?: string;
  children: ReactNode;
  scale?: number;
  fill?: boolean;
}) {
  const deck = useSlideshowContextSafe();
  const current = deck?.currentSlide;
  return (
    <Slide className={styles.deck}>
      {current !== undefined && <span className={fps.pageNumber}>{current + 1} / {deck?.totalSteps}</span>}
      <div className={styles.frame}>
        <header className={styles.frameIn}>
          {section && <PartNav section={section} />}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && (
            <div className={styles.subtitleRow}>
              <p className={styles.subtitle}>{subtitle}</p>
            </div>
          )}
          <div className={`accent-bar ${styles.bar}`} />
        </header>
        <div className={`${styles.body} ${styles.frameIn} ${fill ? styles.bodyFill : ""}`} style={bodyScale(scale)}>
          {children}
        </div>
      </div>
    </Slide>
  );
}

/** Icon rows: a tinted icon, a bold lead and a one-line tail. */
function Points({ items, cols = 1, head }: { items: Point[]; cols?: number; head?: string }) {
  return (
    <div>
      {head && <p className={fps.sideHead}>{head}</p>}
      <div className={fps.points} style={columns(cols)}>
        {items.map((item, index) => (
          <div key={item.lead} className={`${fps.point} ${styles.enter}`} style={enter(index)}>
            <span className={fps.pointIcon}>
              <item.icon stroke={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className={fps.pointLead}>{item.lead}</p>
              {item.text && <p className={fps.pointText}>{item.text}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Small grey chips in place of footnote paragraphs. */
function Chips({ items }: { items: Chip[] }) {
  return (
    <div className={`${fps.chips} ${fps.chipsNote}`}>
      {items.map((item) => (
        <span key={item.text} className={fps.chip}>
          <item.icon stroke={1.9} aria-hidden="true" />
          {item.text}
        </span>
      ))}
    </div>
  );
}

/** A headline number with a tinted icon beside it. */
function StatKpi({ stat, small = false, index = 0 }: { stat: Stat; small?: boolean; index?: number }) {
  return (
    <div className={`${fps.kpi} ${small ? fps.kpiSmall : ""} ${styles.enter}`} style={enter(index)}>
      <div className={fps.kpiTop}>
        <span className={fps.kpiIcon}>
          <stat.icon stroke={1.75} aria-hidden="true" />
        </span>
        <p className={fps.kpiValue}>{stat.value}</p>
      </div>
      <p className={fps.kpiLabel}>{stat.label}</p>
    </div>
  );
}

function Stats({ items, small = false }: { items: Stat[]; small?: boolean }) {
  return (
    <div className={fps.kpis} style={columns(items.length)}>
      {items.map((stat, index) => (
        <StatKpi key={stat.value} stat={stat} small={small} index={index} />
      ))}
    </div>
  );
}

/** Maths, rendered to HTML when the slide renders. */
function Tex({ tex, inline = false }: { tex: string; inline?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: !inline, throwOnError: false });
  // KaTeX output from fixed strings in this file, not user input.
  if (inline) {
    // eslint-disable-next-line react/no-danger
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  }
  // eslint-disable-next-line react/no-danger
  return <div className={styles.equation} dangerouslySetInnerHTML={{ __html: html }} />;
}

// ---------- Cover and in brief ----------

export function TitleSlide() {
  const speaker = speakers["vahid-ahmadi"];
  return (
    <Slide isCover>
      <div className="relative z-10 flex flex-col items-center justify-center space-y-9">
        <div className="h-1 w-20 rounded-full bg-white/30" />
        <h1 className="font-display text-center text-6xl font-bold text-white">Who bears the AI shock?</h1>
        <p className="text-center text-3xl text-white opacity-85">The distributional and fiscal incidence in the UK</p>
        <div className="mt-2 flex flex-col items-center text-center">
          <div className="relative mb-3 h-28 w-28 overflow-hidden rounded-full border-2 border-white/40">
            <BasePathImage src="/images/fps-berlin-2026/vahid-ahmadi.jpg" alt={speaker.name} fill className="object-cover" />
          </div>
          <p className="text-xl font-semibold text-white">{speaker.name}</p>
          <p className="text-base font-light text-white/80">Research Associate</p>
        </div>
        <div className="pt-2 text-center text-lg text-white opacity-80">
          <p>2026 Franco-German Fiscal Policy Seminar</p>
          <p>AI and the Future of Public Finances</p>
        </div>
      </div>
    </Slide>
  );
}

export function AgendaSlide() {
  return (
    <Frame title="Agenda" subtitle="25 minutes, then discussion" scale={1.05}>
      <div className={fps.agenda}>
        <div className={`${fps.agendaRow} ${styles.enter}`} style={enter(0)}>
          <span className={fps.agendaNum} />
          <span className={fps.kpiIcon}>
            <IconInfoCircle stroke={1.75} aria-hidden="true" />
          </span>
          <span className={fps.agendaTitle}>Introduction</span>
          <span className={fps.agendaText}>PolicyEngine, the open-source model behind the paper</span>
        </div>
        {parts.map((part, index) => (
          <div key={part.key} className={`${fps.agendaRow} ${styles.enter}`} style={enter(index + 1)}>
            <span className={fps.agendaNum}>{index + 1}</span>
            <span className={fps.kpiIcon}>
              <part.icon stroke={1.75} aria-hidden="true" />
            </span>
            <span className={fps.agendaTitle}>{part.title}</span>
            <span className={fps.agendaText}>{part.agenda}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** A divider slide that opens one of the five parts. */
function SectionSlide({ section }: { section: PartKey }) {
  const index = parts.findIndex((part) => part.key === section);
  const part = parts[index];
  const deck = useSlideshowContextSafe();
  const current = deck?.currentSlide;
  return (
    <Slide className={styles.deck}>
      {current !== undefined && <span className={fps.pageNumber}>{current + 1} / {deck?.totalSteps}</span>}
      <div className={styles.frame}>
        <header className={styles.frameIn}>
          <PartNav section={section} />
        </header>
        <div className={fps.section}>
          <span className={fps.sectionIcon}>
            <part.icon stroke={1.5} aria-hidden="true" />
          </span>
          <p className={fps.sectionNum}>Part {index + 1}</p>
          <h1 className={fps.sectionTitle}>{part.title}</h1>
          <p className={fps.sectionText}>{part.agenda}</p>
        </div>
      </div>
    </Slide>
  );
}

export const SectionQuestionSlide = () => <SectionSlide section="question" />;
export const SectionMethodSlide = () => <SectionSlide section="method" />;
export const SectionCentralSlide = () => <SectionSlide section="central" />;
export const SectionComparisonsSlide = () => <SectionSlide section="comparisons" />;
export const SectionSensitivitySlide = () => <SectionSlide section="sensitivity" />;

// ---------- 1. The question ----------

export function ExposureSlide() {
  const maxRate = Math.max(...jobLoss.map((row) => row.rate));
  return (
    <Frame
      section="question"
      title="The most exposed jobs are well paid, so who is hit sets the cost"
      subtitle="Our assumption: a 7% average job loss, shared out by each group's AI exposure score (Felten et al. 2021, mapped to UK jobs by DSIT 2023, adjusted as in Pizzinelli et al. 2023)"
      scale={1.05}
      fill
    >
      <div className={`${fps.split} ${fps.splitWide}`}>
        <table className={`${fps.table} ${fps.compact}`}>
          <thead>
            <tr>
              <th>Occupation group</th>
              <th className={fps.num}>Job-loss rate</th>
            </tr>
          </thead>
          <tbody>
            {jobLoss.map((row) => (
              <tr key={row.group}>
                <td className={fps.rowName}>{row.group}</td>
                <td className={fps.num}>
                  <span className={fps.rateCell}>
                    {row.rate.toFixed(1)}%
                    <span className={fps.rateTrack}>
                      <span className={fps.rateFill} style={{ display: "block", width: `${(row.rate / maxRate) * 100}%` }} />
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Points items={exposureWhy} head="Why who is hit matters" />
      </div>
    </Frame>
  );
}

export function QuestionsSlide() {
  return (
    <Frame section="question" title="The size of the shock leaves two questions open" subtitle="I hold the size fixed, then test five rules for who loses the job, and job loss against wage cuts" scale={1.08}>
      <div className={`${styles.cards} ${styles.cardsOpen}`} style={columns(2)}>
        {openQuestions.map((question, index) => (
          <div key={question.title} className={`${styles.card} ${styles.enter}`} style={enter(index)}>
            <div className={fps.kpiHead}>
              <Badge icon={question.icon} size="large" />
              <h2 style={{ margin: 0 }}>{question.title}</h2>
            </div>
            <div style={{ marginTop: "calc(var(--u) * 1.6)" }}>
              <Points items={question.views} />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ---------- 2. Data and method ----------

function Flow({ steps }: { steps: { icon: Icon; title: string; text: string; owner?: string }[] }) {
  return (
    <div className={styles.flow} style={{ gridTemplateColumns: steps.map(() => "minmax(0, 1fr)").join(" auto ") }}>
      {steps.map((step, index) => (
        <Fragment key={step.title}>
          {index > 0 && (
            <div className={styles.arrow} style={{ gridRow: 1 }}>
              <IconArrowRight stroke={2.2} aria-hidden="true" />
            </div>
          )}
          <div className={`${styles.step} ${styles.enter}`} style={{ gridRow: 1, ...enter(index) }}>
            <div className={styles.stepTop}>
              <Badge icon={step.icon} />
              <span className={styles.stepMarks}>
                <span className={styles.stepIndex}>{index + 1}</span>
              </span>
            </div>
            {step.owner && <p className={styles.owner}>{step.owner}</p>}
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export function MethodSlide() {
  return (
    <Frame
      section="method"
      title="From occupation exposure to household incomes"
      subtitle="The same tax-benefit model, run on the data before and after the shock"
      scale={1.15}
    >
      <Flow steps={methodFlow} />
      <Points items={outcomeDefs} cols={4} head="Four outcomes, under 2027–28 tax and benefit rules" />
    </Frame>
  );
}

export function ScenarioSlide() {
  return (
    <Frame
      section="method"
      title="The shock has three channels: job loss, pay, capital income"
      subtitle="Step 3: a scenario, not a forecast. Goldman Sachs' 2023 estimate of the share of US jobs AI could replace (Briggs and Kodnani 2023, as used by Doorley et al. 2026)"
      scale={0.88}
    >
      <div className={`${styles.cards} ${styles.cardsOpen}`} style={columns(3)}>
        {scenarioInputs.map((stat, index) => (
          <div key={stat.value} className={`${styles.card} ${fps.shockCard} ${styles.enter}`} style={enter(index)}>
            <p className={fps.shockTitle}>
              <span className={fps.kpiIcon}>
                <stat.icon stroke={1.75} aria-hidden="true" />
              </span>
              {shockCards[index].title}
            </p>
            <div className={fps.kpiTop}>
              <span className={fps.kpiValue}>{stat.value}</span>
              <span className={fps.kpiLabel} style={{ marginTop: 0 }}>{shockCards[index].plain}</span>
            </div>
            <p className={fps.pointText}>{shockCards[index].detail}</p>
          </div>
        ))}
      </div>
      <div>
        <p className={fps.sideHead}>How the shock is applied</p>
        <Chips items={scenarioChips} />
      </div>
    </Frame>
  );
}

// ---------- PolicyEngine and the method in detail ----------

// The organisation facts and government logos are the BIST deck's
// (bist-2026/content.ts, whoWeAre), which pins each claim to its source.
type LogoOrg = {
  name: string;
  logo?: string;
  width?: number;
  pixelHeight?: number;
  height?: number;
  darken?: boolean;
  caption?: string;
};

// US public bodies, as the other PolicyEngine decks in this repo state them:
// BEA (Distribution of Personal Income technical document, June 2026), the
// Joint Economic Committee (Immigration Fiscal Impact Calculator) and the
// Atlanta Fed (memorandum of understanding; Policy Rules Database).
const usBodies: LogoOrg[] = [
  { name: "Bureau of Economic Analysis", logo: "/logos/organizations/bea.png", width: 1349, pixelHeight: 508, height: 3.4, caption: "Runs it for its personal income distribution" },
  { name: "Joint Economic Committee", logo: "/logos/organizations/jec.png", width: 400, pixelHeight: 400, height: 3.8, caption: "Congressional committee staff built a calculator on it" },
  { name: "Federal Reserve Bank of Atlanta", logo: "/logos/organizations/atlanta-fed.png", width: 4118, pixelHeight: 274, height: 1.9, caption: "Partnership on its Policy Rules Database" },
];

function LogoRow({ orgs }: { orgs: readonly LogoOrg[] }) {
  return (
    <div className={fps.logos} style={columns(orgs.length)}>
      {orgs.map((org) => (
        <div key={org.name} className={fps.logoCell}>
          <span className={fps.logoMark}>
            {org.logo ? (
              <BasePathImage
                src={org.logo}
                alt={`${org.name} logo`}
                width={org.width ?? 1}
                height={org.pixelHeight ?? 1}
                className={org.darken ? fps.logoDarken : undefined}
                style={{ height: `calc(var(--u) * ${org.height})`, width: "auto" }}
              />
            ) : (
              <span className={fps.wordmark} style={{ display: "inline-flex", alignItems: "center", gap: "calc(var(--u) * 0.6)" }}>
                <IconBuildingBank stroke={1.6} aria-hidden="true" style={{ width: "calc(var(--u) * 3)", height: "calc(var(--u) * 3)" }} />
                {org.name}
              </span>
            )}
          </span>
          <p className={fps.logoCaption}>
            {org.caption === "Built 10ds-microsim on it" ? "10 Downing Street's data science team built a model on it" : org.caption}
          </p>
        </div>
      ))}
    </div>
  );
}

export function PolicyEngineSlide() {
  const { facts, government } = whoWeAre;
  return (
    <Frame
      title="PolicyEngine: the open-source model behind the paper"
      subtitle="Tax-benefit microsimulation for the UK and the US"
      scale={0.98}
    >
      <div className={fps.kpis} style={columns(3)}>
        {facts.map((fact, index) => (
          <div key={fact.title} className={`${fps.kpi} ${styles.enter}`} style={enter(index)}>
            <div className={fps.kpiHead}>
              <span className={fps.kpiIcon}>
                <fact.icon stroke={1.75} aria-hidden="true" />
              </span>
              <p className={fps.kpiTitle} style={{ margin: 0 }}>
                {fact.title}
              </p>
            </div>
            <p className={fps.kpiLabel}>
              {fact.text}
              {"cite" in fact && fact.cite ? ` (${fact.cite.text.replace("et al., 2026,", "et al. 2026,")})` : ""}
            </p>
          </div>
        ))}
      </div>
      <div>
        <p className={fps.sideHead}>UK public bodies</p>
        <LogoRow orgs={government} />
        <p className={fps.sideHead} style={{ marginTop: "calc(var(--u) * 1.6)" }}>US public bodies</p>
        <LogoRow orgs={usBodies} />
      </div>
    </Frame>
  );
}

export function ExposureMethodSlide() {
  return (
    <Frame
      section="method"
      title="How exposed is each job to AI?"
      subtitle="Step 2: one exposure score for each of nine UK occupation groups"
      scale={1.06}
    >
      <Flow steps={exposureBuild} />
      <p className={fps.sideHead} style={{ marginTop: "calc(var(--u) * 1.4)" }}>Example: three of the nine groups</p>
      <table className={`${fps.table} ${fps.compact}`}>
        <thead>
          <tr>
            <th>Occupation group</th>
            <th>1. How much AI can do</th>
            <th>2. Help or replace?</th>
            <th>3. Rank and job loss</th>
          </tr>
        </thead>
        <tbody>
          {exposureExample.map((row) => (
            <tr key={row.group}>
              <td className={fps.rowName}>{row.group}</td>
              <td>{row.can}</td>
              <td>{row.helps}</td>
              <td className={fps.rowName}>{row.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

export function DataSlide() {
  return (
    <Frame
      section="method"
      title="Microcosm: the Family Resources Survey, completed and reweighted"
      subtitle="Step 1: PolicyEngine's calibrated UK household data, 2024–25 survey projected to 2027–28"
      scale={1.02}
    >
      <Stats items={dataFacts} />
      <div style={{ marginTop: "calc(var(--u) * 1.5)" }}>
        <Flow steps={buildStages} />
      </div>
    </Frame>
  );
}

export function ImputationSlide() {
  return (
    <Frame
      section="method"
      title="Imputation draws from the conditional distribution, not the mean"
      subtitle="Missing variables drawn from donor surveys, one at a time"
      scale={1.05}
    >
      <div className={`${fps.split} ${fps.splitEven}`} style={{ alignItems: "center" }}>
        <div>
          <p className={fps.eqLabel}>For record i and variable v = 1, …, V, in a fixed order</p>
          <p className={fps.eqTag}>Regime gate (zero or positive)</p>
          <Tex tex={imputationTex.gate} />
          <p className={fps.eqTag}>Draw among non-zero donors</p>
          <Tex tex={imputationTex.draw} />
          <div className={fps.chips} style={{ marginTop: "calc(var(--u) * 1)" }}>
            {imputationLegend.map((item) => (
              <span key={item.text} className={fps.chip}>
                <Tex tex={item.tex} inline />
                {item.text}
              </span>
            ))}
          </div>
        </div>
        <Points items={imputationPoints} />
      </div>
    </Frame>
  );
}

export function CalibrationSlide() {
  return (
    <Frame
      section="method"
      title="Calibration: 98.7% of 1,514 official totals matched within 10%"
      subtitle="One weight per household, fitted to published totals (7 November build, in sample)"
      scale={0.94}
    >
      <div className={fps.split} style={{ alignItems: "start" }}>
        <table className={`${fps.table} ${fps.calTable}`}>
          <thead>
            <tr>
              <th>Publisher</th>
              <th>Targets by topic</th>
              <th className={fps.num}>Targets</th>
              <th className={fps.num}>Within 10%</th>
            </tr>
          </thead>
          <tbody>
            {targetRows.map((row, index) => (
              <tr key={row.topic} className={index > 0 && targetRows[index - 1].source === row.source ? fps.sameBlock : undefined}>
                <td className={fps.rowName}>{index > 0 && targetRows[index - 1].source === row.source ? "" : row.source}</td>
                <td>{row.topic}</td>
                <td className={fps.num}>{row.count.toLocaleString("en-GB")}</td>
                <td className={fps.num}>{row.within.toLocaleString("en-GB")}</td>
              </tr>
            ))}
            <tr className={fps.rowCentral}>
              <td className={fps.rowName}>Total</td>
              <td>38 families, equal weight</td>
              <td className={fps.num}>{targetRows.reduce((t, r) => t + r.count, 0).toLocaleString("en-GB")}</td>
              <td className={fps.num}>{targetRows.reduce((t, r) => t + r.within, 0).toLocaleString("en-GB")}</td>
            </tr>
          </tbody>
        </table>
        <div className={fps.kpis} style={{ gridTemplateColumns: "1fr", gap: "calc(var(--u) * 1.4)" }}>
          <div className={fps.eqBox}>
            <Tex tex={calibrationTex} />
          </div>
          <Points items={calibrationLegend} />
          {calibrationFacts.slice(2).map((fact) => (
            <div key={fact.value} className={fps.kpiInline}>
              <div className={fps.kpiTop}>
                <span className={fps.kpiIcon}>
                  <fact.icon stroke={1.75} aria-hidden="true" />
                </span>
                <p className={fps.kpiValue}>{fact.value}</p>
              </div>
              <p className={fps.kpiLabel}>{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function DrawsSlide() {
  return (
    <Frame
      section="method"
      title="Who loses the job is drawn at random, so results average many draws"
      subtitle="Within each occupation group's quota"
      scale={1.12}
    >
      <Stats items={drawFacts} />
      <Points items={drawPoints} cols={2} />
      <Chips items={drawUses} />
    </Frame>
  );
}

// ---------- 3. The central case ----------

export function CentralSlide() {
  // Scale the waterfall to the gross displacement cost.
  const top = channels[0].value;
  const pct = (value: number) => `${(Math.abs(value) / top) * 100}%`;
  const afterWage = top + channels[1].value;
  return (
    <Frame section="central" title="£7.3bn a year: what is left after much larger flows cancel out" subtitle="A scenario, not a forecast. Central case: one of five rules for who loses the job (slide 18). 2027–28, average of 50 runs" scale={0.93}>
      <Stats items={central} small />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "calc(var(--u) * 2)",
          alignSelf: "flex-start",
          background: "var(--tint)",
          borderRadius: "calc(var(--u) * 0.8)",
          padding: "calc(var(--u) * 0.6) calc(var(--u) * 1.6)",
          color: "var(--pe-dark)",
        }}
      >
        <span className={fps.sideHead} style={{ margin: 0, border: 0, padding: 0 }}>Who loses the job</span>
        <span style={{ fontSize: "1.3em" }}>
          <Tex tex={centralRuleTex} inline />
        </span>
      </div>
      <div>
        <p className={fps.sideHead}>The three channels alone, £bn a year (average of 20 runs)</p>
        <div className={fps.waterfall}>
          <p className={fps.wfLabel}>
            {channels[0].label}
            <span>{channels[0].text}</span>
          </p>
          <div className={fps.wfTrack}>
            <div className={`${fps.wfBar} ${fps.wfCost}`} style={{ left: 0, width: "100%" }}>
              +{channels[0].value}
            </div>
          </div>
          <p className={fps.wfLabel}>
            {channels[1].label}
            <span>{channels[1].text}</span>
          </p>
          <div className={fps.wfTrack}>
            <div className={`${fps.wfBar} ${fps.wfGain}`} style={{ left: pct(afterWage), width: pct(channels[1].value) }}>
              {channels[1].value.toString().replace("-", "−")}
            </div>
          </div>
          <p className={fps.wfLabel}>
            {channels[2].label}
            <span>{channels[2].text}</span>
          </p>
          <div className={fps.wfTrack}>
            <div className={`${fps.wfBar} ${fps.wfGain}`} style={{ left: pct(afterWage + channels[2].value), width: pct(channels[2].value) }}>
              {channels[2].value.toString().replace("-", "−")}
            </div>
          </div>
          <p className={fps.wfLabel}>
            Net cost
            <span>these 20 runs; all 50 give 7.3</span>
          </p>
          <div className={fps.wfTrack}>
            <div className={`${fps.wfBar} ${fps.wfNet}`} style={{ left: 0, width: pct(7.2) }}>
              7.2
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ---------- Native decile charts (data from uk-ai-study results/jr16) ----------

// Shared chart style: muted text tokens, hairline grid, 2px lines, ringed dots.
// Sizes are in viewBox units; each chart is drawn at about 1:1 on a 1440px slide.
const chart = {
  tick: 13,
  label: 14,
  title: 13,
  grid: "var(--color-gray-200)",
  axis: "var(--color-gray-400)",
  ring: "white",
};
const chartText: CSSProperties = { fontFamily: "inherit", fill: "var(--color-gray-500)" };
const chartInk: CSSProperties = { fontFamily: "inherit", fill: "var(--pe-dark)" };

// Column with a 4px rounded data end and a square baseline.
function columnPath(x: number, w: number, yTop: number, yBase: number, r = 4) {
  const h = yBase - yTop;
  const rr = Math.min(r, h, w / 2);
  return `M${x},${yBase} V${yTop + rr} Q${x},${yTop} ${x + rr},${yTop} H${x + w - rr} Q${x + w},${yTop} ${x + w},${yTop + rr} V${yBase} Z`;
}

function NotShown({ x, y }: { x: number; y: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={chart.tick} style={chartText}>
      <tspan x={x} dy={0}>Not</tspan>
      <tspan x={x} dy={15}>shown</tspan>
    </text>
  );
}

function TransitionChart() {
  const W = 720;
  const H = 360;
  const left = 40;
  const right = 8;
  const top = 26;
  const bottom = 46;
  const max = 6;
  const plotH = H - top - bottom;
  const slot = (W - left - right) / transitionByDecile.length;
  const bw = Math.min(30, slot * 0.5);
  const y = (v: number) => top + plotH - (v / max) * plotH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Share of each income decile moving from employment to unemployment, from 1.3% in decile 2 to 5.6% in decile 10; decile 1 not shown">
      {[0, 2, 4, 6].map((t) => (
        <g key={t}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke={t === 0 ? chart.axis : chart.grid} strokeWidth={1} />
          <text x={left - 8} y={y(t) + 4} textAnchor="end" fontSize={chart.tick} style={chartText}>
            {t}
          </text>
        </g>
      ))}
      {transitionByDecile.map((d, i) => {
        const cx = left + slot * i + slot / 2;
        return (
          <g key={d.decile}>
            {d.decile === 1 ? (
              <NotShown x={cx} y={y(3.2)} />
            ) : (
              <>
                <path d={columnPath(cx - bw / 2, bw, y(d.value), y(0))} fill="var(--pe-teal)" />
                <line x1={cx} x2={cx} y1={y(d.high)} y2={y(d.low)} stroke="var(--pe-darker)" strokeWidth={1} strokeOpacity={0.6} />
                <text x={cx} y={y(d.high) - 7} textAnchor="middle" fontSize={chart.label} fontWeight={600} style={chartInk}>
                  {d.value.toFixed(1)}
                </text>
              </>
            )}
            <text x={cx} y={y(0) + 18} textAnchor="middle" fontSize={chart.tick} style={chartText}>
              {d.decile}
            </text>
          </g>
        );
      })}
      <text x={left} y={12} fontSize={chart.title} style={chartText}>
        Per cent of people in each decile
      </text>
      <text x={left + (W - left - right) / 2} y={H - 6} textAnchor="middle" fontSize={chart.title} style={chartText}>
        Income decile
      </text>
    </svg>
  );
}

// Validated categorical set (dataviz validator, light): adjacent pairs pass.
const decompositionParts = [
  { key: "market", label: "Market income", color: "#E08A2E" },
  { key: "benefits", label: "Benefits", color: "#109A92" },
  { key: "tax", label: "Taxes", color: "#4570D0" },
  { key: "other", label: "Other (council tax, pensions)", color: "#D04F7E" },
] as const;

function DecompositionChart() {
  const W = 720;
  const H = 380;
  const left = 40;
  const right = 8;
  const top = 40;
  const bottom = 46;
  const lo = -6;
  const hi = 2;
  const plotH = H - top - bottom;
  const slot = (W - left - right) / decompositionByDecile.length;
  const bw = Math.min(30, slot * 0.5);
  const gap = 1;
  const y = (v: number) => top + ((hi - v) / (hi - lo)) * plotH;
  const legendX = [0, 122, 212, 286, 510];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Change in market income, benefits, taxes and disposable income by decile; decile 8 loses most at 3.7%; decile 1 not shown">
      {decompositionParts.map((part, i) => (
        <g key={part.key} transform={`translate(${left + legendX[i]}, 6)`}>
          <rect width={11} height={11} rx={2} fill={part.color} />
          <text x={17} y={10} fontSize={chart.tick} style={chartInk}>
            {part.label}
          </text>
        </g>
      ))}
      <g transform={`translate(${left + legendX[4]}, 6)`}>
        <rect x={0} y={4} width={20} height={3} rx={1.5} fill="var(--pe-darker)" />
        <text x={26} y={10} fontSize={chart.tick} fontWeight={600} style={chartInk}>
          Net change
        </text>
      </g>
      {[-6, -4, -2, 0, 2].map((t) => (
        <g key={t}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke={t === 0 ? chart.axis : chart.grid} strokeWidth={1} />
          <text x={left - 8} y={y(t) + 4} textAnchor="end" fontSize={chart.tick} style={chartText}>
            {t > 0 ? `+${t}` : t.toString().replace("-", "−")}
          </text>
        </g>
      ))}
      {decompositionByDecile.map((d, i) => {
        const cx = left + slot * i + slot / 2;
        if (d.decile === 1) {
          return (
            <g key={d.decile}>
              <NotShown x={cx} y={y(-2.2)} />
              <text x={cx} y={y(lo) + 18} textAnchor="middle" fontSize={chart.tick} style={chartText}>
                1
              </text>
            </g>
          );
        }
        let up = 0;
        let down = 0;
        const bars = decompositionParts.map((part) => {
          const v = d[part.key];
          const from = v >= 0 ? up : down;
          const to = from + v;
          if (v >= 0) up = to;
          else down = to;
          const yTop = y(Math.max(from, to));
          const h = Math.abs(y(from) - y(to));
          // 2px surface gap between stacked segments (1px trimmed each side).
          const trimmed = Math.max(h - gap * 2, 0.5);
          return <rect key={part.key} x={cx - bw / 2} y={yTop + (h - trimmed) / 2} width={bw} height={trimmed} fill={part.color} />;
        });
        return (
          <g key={d.decile}>
            {bars}
            <rect x={cx - bw / 2 - 4} y={y(d.disposable) - 1.5} width={bw + 8} height={3} rx={1.5} fill="var(--pe-darker)" stroke={chart.ring} strokeWidth={1} />
            {Math.abs(d.disposable) >= 0.9 && (
              <text x={cx} y={y(Math.min(down, d.disposable)) + 17} textAnchor="middle" fontSize={chart.label} fontWeight={600} style={chartInk}>
                {d.disposable.toFixed(1).replace("-", "−")}
              </text>
            )}
            <text x={cx} y={y(lo) + 18} textAnchor="middle" fontSize={chart.tick} style={chartText}>
              {d.decile}
            </text>
          </g>
        );
      })}
      <text x={left - 30} y={y(hi) - 12} fontSize={chart.title} style={chartText}>
        %
      </text>
      <text x={left + (W - left - right) / 2} y={H - 6} textAnchor="middle" fontSize={chart.title} style={chartText}>
        Income decile
      </text>
    </svg>
  );
}

export function TransitionSlide() {
  return (
    <Frame
      section="central"
      title="Job loss falls mostly in the upper half of the distribution"
      subtitle="Share of each income decile moving from employment to unemployment"
      scale={1.05}
      fill
    >
      <div className={`${fps.split} ${fps.splitWide} ${fps.figureShort}`} style={{ alignItems: "center" }}>
        <figure className={fps.figure}>
          <TransitionChart />
          <figcaption>Average of 50 runs; lines: 95% interval for the average. Decile 1 blank: depends on household ranking</figcaption>
        </figure>
        <div style={{ display: "grid", gap: "calc(var(--u) * 2)" }}>
          {transitionStats.map((stat, index) => (
            <StatKpi key={stat.value} stat={stat} small index={index} />
          ))}
          <Points items={transitionPoints} />
        </div>
      </div>
    </Frame>
  );
}

export function DecompositionSlide() {
  return (
    <Frame
      section="central"
      title="The income loss falls in the upper-middle deciles"
      subtitle="Change by decile in market income, benefits and taxes, as a share of baseline disposable income (one run)"
      scale={1.0}
      fill
    >
      <div className={`${fps.split} ${fps.splitWide} ${fps.figureShort}`} style={{ alignItems: "center" }}>
        <figure className={fps.figure}>
          <DecompositionChart />
        </figure>
        <Points items={decompositionPoints} />
      </div>
    </Frame>
  );
}

export function AbsorptionSlide() {
  return (
    <Frame
      section="central"
      title="A second scenario, job loss only: of each £1 lost, 29p comes back"
      subtitle="Not the central case: 1.67% of employees lose their job (the size of the OBR's scenario), with no pay rise or capital gain"
      scale={1.0}
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)", gap: "calc(var(--u) * 3.5)", alignItems: "center" }}>
        <div>
          <p className={fps.sideHead}>Where £1 of lost pay goes</p>
          <div style={{ display: "flex", height: "calc(var(--u) * 6)", borderRadius: "calc(var(--u) * 0.6)", overflow: "hidden" }}>
            {poundSplit.map((part) => (
              <div
                key={part.text}
                style={{
                  width: `${part.pence}%`,
                  background: part.color,
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "calc(var(--u) * 2.2)",
                }}
              >
                {part.pence > 10 ? part.label : ""}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gap: "calc(var(--u) * 0.6)", marginTop: "calc(var(--u) * 1.6)" }}>
            {poundSplit.map((part) => (
              <div key={part.text} style={{ display: "flex", alignItems: "baseline", gap: "calc(var(--u) * 0.7)" }}>
                <span style={{ width: "calc(var(--u) * 1.3)", height: "calc(var(--u) * 1.3)", borderRadius: 3, background: part.color, flex: "none", alignSelf: "center" }} />
                <span style={{ fontSize: "calc(var(--u) * 2.4)", fontWeight: 700, color: "var(--pe-dark)" }}>{part.label}</span>
                <span style={{ fontSize: "calc(var(--u) * 1.6)", color: "var(--color-gray-600)" }}>{part.text}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "calc(var(--u) * 2)", fontSize: "calc(var(--u) * 1.45)", color: "var(--color-gray-600)", lineHeight: 1.35 }}>{benefitNote}</p>
        </div>
        <div style={{ background: "var(--color-gray-50)", borderRadius: "calc(var(--u) * 1)", padding: "calc(var(--u) * 1.8) calc(var(--u) * 2)" }}>
          <Points items={absorptionVariants} head="Why benefits give back so little" />
        </div>
      </div>
    </Frame>
  );
}

// ---------- 4. Who loses the job, and how ----------

function IncidenceDecileChart() {
  const W = 560;
  const H = 270;
  const left = 34;
  const right = 10;
  const top = 26;
  const bottom = 44;
  const max = 9;
  const shown = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const plotH = H - top - bottom;
  const step = (W - left - right) / 10;
  const x = (decile: number) => left + (decile - 0.5) * step;
  const y = (v: number) => top + plotH - (v / max) * plotH;
  // Draw the central rule last so it sits on top.
  const order = [...incidenceChart].sort((a, b) => Number(a.key === "exposure") - Number(b.key === "exposure"));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Share of each income decile losing the job under five rules, deciles 2 to 10; all rise towards the top, most steeply under the top-loaded rule; decile 1 not shown">
      {[0, 3, 6, 9].map((t) => (
        <g key={t}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke={t === 0 ? chart.axis : chart.grid} strokeWidth={1} />
          <text x={left - 8} y={y(t) + 4} textAnchor="end" fontSize={chart.tick} style={chartText}>
            {t}
          </text>
        </g>
      ))}
      <NotShown x={x(1)} y={y(4.6)} />
      {order.map((rule) => {
        const central = rule.key === "exposure";
        const points = shown.map((decile) => `${x(decile)},${y(rule.deciles[decile - 1])}`).join(" ");
        return (
          <g key={rule.key}>
            <polyline points={points} fill="none" stroke={rule.color} strokeWidth={central ? 3 : 2} strokeLinejoin="round" strokeLinecap="round" />
            {shown.map((decile) => (
              <circle key={decile} cx={x(decile)} cy={y(rule.deciles[decile - 1])} r={4} fill={rule.color} stroke={chart.ring} strokeWidth={2} />
            ))}
          </g>
        );
      })}
      {[1, ...shown].map((decile) => (
        <text key={decile} x={x(decile)} y={y(0) + 18} textAnchor="middle" fontSize={chart.tick} style={chartText}>
          {decile}
        </text>
      ))}
      <text x={left} y={12} fontSize={chart.title} style={chartText}>
        Per cent losing the job
      </text>
      <text x={left + (W - left - right) / 2} y={H - 6} textAnchor="middle" fontSize={chart.title} style={chartText}>
        Income decile
      </text>
    </svg>
  );
}

// Label offsets in chart units (£bn, points).
const scatterLabels: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end"; leader?: boolean }> = {
  uniform: { dx: 0, dy: -0.4, anchor: "middle" },
  junior: { dx: -0.4, dy: 0.6, anchor: "middle", leader: true },
  exposure: { dx: 1.4, dy: -0.6, anchor: "start", leader: true },
  compression: { dx: 1.3, dy: -0.05, anchor: "start" },
  klein_top_loaded: { dx: -3.3, dy: -0.05, anchor: "end" },
};

function CostPovertyChart() {
  const W = 560;
  const H = 270;
  const left = 34;
  const right = 14;
  const top = 26;
  const bottom = 44;
  const xMax = 32;
  const yMax = 3.5;
  const plotH = H - top - bottom;
  const x = (v: number) => left + (v / xMax) * (W - left - right);
  const y = (v: number) => top + plotH - (v / yMax) * plotH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Cost to the budget against the rise in absolute poverty for five rules: cost ranges from £1.9bn to £27.7bn while poverty rises by 2.4 to 3.0 points">
      {[0, 1, 2, 3].map((t) => (
        <g key={`y${t}`}>
          <line x1={left} x2={W - right} y1={y(t)} y2={y(t)} stroke={t === 0 ? chart.axis : chart.grid} strokeWidth={1} />
          <text x={left - 8} y={y(t) + 4} textAnchor="end" fontSize={chart.tick} style={chartText}>
            {t}
          </text>
        </g>
      ))}
      {[0, 10, 20, 30].map((t) => (
        <text key={`x${t}`} x={x(t)} y={y(0) + 18} textAnchor="middle" fontSize={chart.tick} style={chartText}>
          {t}
        </text>
      ))}
      <text x={left} y={12} fontSize={chart.title} style={chartText}>
        Rise in absolute poverty, points
      </text>
      <text x={left + (W - left - right) / 2} y={H - 6} textAnchor="middle" fontSize={chart.title} style={chartText}>
        Cost to the budget, £bn a year
      </text>
      {[...incidenceChart].sort((a, b) => Number(b.key === "exposure") - Number(a.key === "exposure")).map((rule) => {
        const label = scatterLabels[rule.key];
        const lx = x(rule.cost + label.dx);
        const ly = y(rule.poverty + label.dy);
        return (
          <g key={rule.key}>
            <line x1={x(rule.cost - rule.costSd)} x2={x(rule.cost + rule.costSd)} y1={y(rule.poverty)} y2={y(rule.poverty)} stroke={rule.color} strokeWidth={1.5} strokeOpacity={0.5} />
            <line x1={x(rule.cost)} x2={x(rule.cost)} y1={y(rule.poverty - rule.povertySd)} y2={y(rule.poverty + rule.povertySd)} stroke={rule.color} strokeWidth={1.5} strokeOpacity={0.5} />
            {label.leader && <line x1={x(rule.cost)} y1={y(rule.poverty)} x2={lx} y2={ly + (label.dy > 0 ? 4 : -12)} stroke={chart.axis} strokeWidth={1} />}
            <circle cx={x(rule.cost)} cy={y(rule.poverty)} r={rule.key === "exposure" ? 6 : 5} fill={rule.color} stroke={chart.ring} strokeWidth={2} />
            <text x={lx} y={ly + 4} textAnchor={label.anchor} fontSize={chart.label} fontWeight={600} style={chartInk}>
              {rule.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function IncidenceSlide() {
  return (
    <Frame
      section="comparisons"
      title="Who loses the job changes the cost a lot, and poverty very little"
      subtitle="The same 2.04m job losses, shared out by five different rules"
      scale={0.82}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "calc(var(--u) * 1.6)", marginBottom: "calc(var(--u) * 1.4)" }}>
        {incidenceChart.map((rule, index) => (
          <div key={rule.key} style={{ display: "flex", gap: "calc(var(--u) * 0.7)", alignItems: "flex-start" }}>
            <span style={{ width: "calc(var(--u) * 1.2)", height: "calc(var(--u) * 1.2)", borderRadius: "50%", background: rule.color, flex: "none", marginTop: "calc(var(--u) * 0.45)" }} />
            <div style={{ lineHeight: 1.25 }}>
              <div style={{ fontWeight: 700, fontSize: "calc(var(--u) * 1.55)", color: "var(--pe-dark)" }}>
                {rule.name} <span style={{ fontWeight: 400, color: "var(--color-gray-600)" }}>£{incidenceRows[index].cost}bn</span>
              </div>
              <div style={{ fontSize: "calc(var(--u) * 1.35)", color: "var(--color-gray-600)" }}>{rule.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "calc(var(--u) * 3)", alignItems: "start" }}>
        <div>
          <p className={fps.sideHead}>Who loses the job, by income decile (one run)</p>
          <IncidenceDecileChart />
        </div>
        <div>
          <p className={fps.sideHead}>Cost and poverty, by rule (average of 50 runs)</p>
          <CostPovertyChart />
        </div>
      </div>
    </Frame>
  );
}

export function MarginSlide() {
  const metrics = [
    { title: "Cost to the budget", note: "£bn a year; pay rise and capital gain on in both", job: margins.job.cost, wage: margins.wage.cost, fmt: (v: number) => `£${v.toFixed(1)}bn` },
    { title: "Rise in absolute poverty", note: "points, before housing costs", job: margins.job.bhc, wage: margins.wage.bhc, fmt: (v: number) => `+${v.toFixed(2)}` },
    { title: "Budget cost per £1 lost", note: "job loss or wage cut alone, employer NI included", job: margins.job.perPound, wage: margins.wage.perPound, fmt: (v: number) => `${v}p` },
  ];
  const rows = [
    { key: "job" as const, label: "Job loss", color: "var(--pe-teal)" },
    { key: "wage" as const, label: "Wage cuts", color: "var(--pe-amber-dark)" },
  ];
  return (
    <Frame
      section="comparisons"
      title="Cutting pay instead of jobs: the budget loses more, but poverty rises less"
      subtitle="The same total earnings loss, as job loss (central case) or as wage cuts, larger in more exposed jobs"
      scale={0.86}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(var(--u) * 2.4)" }}>
        {metrics.map((metric) => {
          const max = Math.max(metric.job, metric.wage);
          return (
            <div key={metric.title} style={{ background: "var(--color-gray-50)", borderRadius: "calc(var(--u) * 1)", padding: "calc(var(--u) * 1.6) calc(var(--u) * 1.8)" }}>
              <div style={{ fontWeight: 700, fontSize: "calc(var(--u) * 1.9)", color: "var(--pe-dark)" }}>{metric.title}</div>
              <div style={{ fontSize: "calc(var(--u) * 1.3)", color: "var(--color-gray-600)", marginBottom: "calc(var(--u) * 1.4)", minHeight: "calc(var(--u) * 3.4)" }}>{metric.note}</div>
              <div style={{ display: "grid", gap: "calc(var(--u) * 1.1)" }}>
                {rows.map((row) => (
                  <div key={row.key}>
                    <div style={{ fontSize: "calc(var(--u) * 1.35)", color: "var(--color-gray-700)", marginBottom: "calc(var(--u) * 0.3)" }}>{row.label}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "calc(var(--u) * 0.8)" }}>
                      <div style={{ width: `${(metric[row.key] / max) * 70}%`, minWidth: 6, height: "calc(var(--u) * 2.6)", background: row.color, borderRadius: 3 }} />
                      <span style={{ fontWeight: 700, fontSize: "calc(var(--u) * 2.3)", color: "var(--pe-dark)", whiteSpace: "nowrap" }}>{metric.fmt(metric[row.key])}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <Points items={marginWhy} cols={3} head="Why the two differ" />
    </Frame>
  );
}

// ---------- 5. What moves the cost, and policy ----------

export function BreakEvenSlide() {
  return (
    <Frame
      section="sensitivity"
      title="Three assumptions can each turn the cost to zero"
      subtitle="The £7.3bn is a small net of large flows; the value at which each brings the cost to zero"
      scale={1.02}
    >
      <div className={fps.split}>
        <div>
          {breakEvens.map((row) => (
            <div key={row.label} className={fps.breakEven}>
              <span className={fps.kpiIcon}>
                <row.icon stroke={1.75} aria-hidden="true" />
              </span>
              <span className={fps.breakEvenLabel}>
                {row.label}
                <span className={fps.breakEvenNote}>{row.note}</span>
              </span>
              <span className={fps.breakEvenFrom}>
                <span className={fps.breakEvenCaption}>Central</span>
                {row.central}
              </span>
              <span className={fps.breakEvenTo}>
                <span className={fps.breakEvenCaption}>Break-even</span>
                {row.breakEven}
              </span>
            </div>
          ))}
        </div>
        <Points items={costMovers} head="Other assumptions: the central cost becomes" />
      </div>
      <Chips items={breakEvenChips} />
    </Frame>
  );
}

function IncomeGridChart() {
  const W = 720;
  const H = 340;
  const left = 46;
  const top = 26;
  const bottom = 44;
  const right = 4;
  const cols = 11;
  const rowsN = incomeGrid.length;
  const cw = (W - left - right) / cols;
  const ch = (H - top - bottom) / rowsN;
  // Diverging: teal for gains, amber for losses, near-white at zero.
  const fill = (v: number) => {
    const t = Math.min(Math.abs(v) / 4.5, 1);
    const alpha = 0.08 + 0.82 * t;
    return v >= 0 ? `rgba(16, 154, 146, ${alpha})` : `rgba(224, 138, 46, ${alpha})`;
  };
  const fmt = (v: number) => {
    const r = Math.round(v * 10) / 10;
    if (r === 0) return "0.0";
    return r > 0 ? `+${r.toFixed(1)}` : `−${Math.abs(r).toFixed(1)}`;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Change in average household disposable income by job-loss rate (0 to 10%) and pay rise (0 to 5%); at 7% job loss it is −0.3% with a 4% pay rise and +0.1% with a 5% pay rise">
      {incomeGrid.map((row, r) => {
        const yy = top + (rowsN - 1 - r) * ch;
        return (
          <g key={r}>
            <text x={left - 8} y={yy + ch / 2 + 4} textAnchor="end" fontSize={chart.tick} style={chartText}>
              {r}
            </text>
            {row.map((v, c) => {
              const xx = left + c * cw;
              const strong = Math.abs(v) > 2.8;
              return (
                <g key={c}>
                  <rect x={xx + 1} y={yy + 1} width={cw - 2} height={ch - 2} rx={4} fill={fill(v)} />
                  <text x={xx + cw / 2} y={yy + ch / 2 + 4} textAnchor="middle" fontSize={chart.tick} fontWeight={c === 7 ? 700 : 400} style={{ fontFamily: "inherit", fill: strong ? "white" : "var(--pe-dark)" }}>
                    {fmt(v)}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={left + 7 * cw} y={top} width={cw} height={rowsN * ch} rx={5} fill="none" stroke="var(--pe-darker)" strokeWidth={2} />
      {Array.from({ length: cols }, (_, c) => (
        <text key={c} x={left + c * cw + cw / 2} y={top + rowsN * ch + 18} textAnchor="middle" fontSize={chart.tick} fontWeight={c === 7 ? 700 : 400} style={c === 7 ? chartInk : chartText}>
          {c}
        </text>
      ))}
      <text x={left} y={12} fontSize={chart.title} style={chartText}>
        Pay rise for those who stay, %
      </text>
      <text x={left + (W - left - right) / 2} y={H - 6} textAnchor="middle" fontSize={chart.title} style={chartText}>
        Job-loss rate, %
      </text>
    </svg>
  );
}

export function GridSlide() {
  return (
    <Frame
      section="sensitivity"
      title="At 7% job loss, average income falls unless pay rises by 5%"
      subtitle="Change in average household disposable income (%), by job-loss rate and pay rise. One run, capital-income rise included"
      scale={1.0}
      fill
    >
      <div className={`${fps.split} ${fps.splitWide}`} style={{ alignItems: "center" }}>
        <IncomeGridChart />
        <Points items={gridPoints} />
      </div>
    </Frame>
  );
}

export function ClosureSlide() {
  // Position on a scale from −5 to +16 £bn.
  const lo = -5;
  const hi = 16;
  const at = (value: number) => `${((value - lo) / (hi - lo)) * 100}%`;
  return (
    <Frame
      section="sensitivity"
      title="Where lost wages go: the budget could lose £14bn or gain £1bn"
      subtitle={`Instead of our assumed rise in savings income, part of the £${closure.labourFall}bn of lost wages becomes company profit, taxed at 25% (one run)`}
      scale={1.05}
    >
      <div className={fps.rangeBox}>
        <div className={fps.rangeLine}>
          <span className={fps.rangeZero} style={{ left: at(0) }} />
          <span className={`${fps.rangeTag} ${fps.rangeAbove}`} style={{ left: at(0), transform: "translateX(-20%)" }}>
            Zero
          </span>
          <span className={fps.rangeTick} style={{ left: at(-0.9) }} />
          <span className={`${fps.rangeTag} ${fps.rangeBelow}`} style={{ left: at(-0.9), transform: "translateX(-30%)" }}>
            <strong>£0.9bn gain</strong>
            all of it becomes UK-owned profit
          </span>
          <span className={fps.rangeTick} style={{ left: at(7.3) }} />
          <span className={`${fps.rangeTag} ${fps.rangeAbove}`} style={{ left: at(7.3) }}>
            <strong>£7.3bn</strong>
            central case, one run
          </span>
          <span className={fps.rangeTick} style={{ left: at(14.4) }} />
          <span className={`${fps.rangeTag} ${fps.rangeBelow}`} style={{ left: at(14.4), transform: "translateX(-75%)" }}>
            <strong>£14.4bn cost</strong>
            half becomes profit, half UK-owned
          </span>
        </div>
      </div>
      <div style={{ marginTop: "calc(var(--u) * 3)" }}>
        <Points items={closurePoints} cols={2} />
      </div>
    </Frame>
  );
}

export function PolicySlide() {
  const big: CSSProperties = { fontSize: "calc(var(--u) * 3.4)", fontWeight: 800, color: "var(--pe-dark)", lineHeight: 1 };
  const cap: CSSProperties = { fontSize: "calc(var(--u) * 1.25)", color: "var(--pe-teal-dark)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "calc(var(--u) * 0.5)" };
  return (
    <Frame
      section="sensitivity"
      title="Three possible policy responses: what they cost and how much poverty falls"
      subtitle="Each added on top of the central shock, 2027–28 (average of 50 runs)"
      scale={0.9}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(var(--u) * 2.4)" }}>
        {policyRows.map((row) => (
          <div key={row.reform} style={{ background: "var(--color-gray-50)", borderRadius: "calc(var(--u) * 1)", padding: "calc(var(--u) * 1.8) calc(var(--u) * 2)", display: "flex", flexDirection: "column", gap: "calc(var(--u) * 1.2)" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "calc(var(--u) * 2)", color: "var(--pe-dark)" }}>{row.reform}</div>
              <div style={{ fontSize: "calc(var(--u) * 1.4)", color: "var(--color-gray-600)", minHeight: "calc(var(--u) * 3.6)", lineHeight: 1.3 }}>{row.text}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "calc(var(--u) * 1.6)" }}>
              <div>
                <div style={cap}>Costs a year</div>
                <div style={big}>£{row.cost}bn</div>
              </div>
              <div>
                <div style={cap}>Poverty falls by</div>
                <div style={big}>
                  {row.bhc.replace("−", "")}
                  <span style={{ fontSize: "calc(var(--u) * 1.5)", fontWeight: 600, marginLeft: "calc(var(--u) * 0.4)" }}>points</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: "calc(var(--u) * 1.35)", color: "var(--color-gray-600)", borderTop: "1px solid var(--color-gray-200)", paddingTop: "calc(var(--u) * 0.9)" }}>
              About £{row.perPoint}bn for each point
            </div>
          </div>
        ))}
      </div>
      <Points items={policyPoints} cols={3} />
    </Frame>
  );
}

export function ConclusionsSlide() {
  return (
    <Frame title="Conclusions and next steps" subtitle="A scenario, not a forecast: the size of the shock is held fixed throughout" scale={0.9}>
      <p className={fps.sideHead}>Findings</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "calc(var(--u) * 2.2)" }}>
        {takeaways.map((item, index) => (
          <div key={item.title} className={styles.enter} style={{ ...enter(index), background: "var(--tint)", borderRadius: "calc(var(--u) * 1)", padding: "calc(var(--u) * 1.8) calc(var(--u) * 2)" }}>
            <span className={fps.kpiIcon}>
              <item.icon stroke={1.75} aria-hidden="true" />
            </span>
            <div style={{ margin: "calc(var(--u) * 1) 0 calc(var(--u) * 0.6)", fontSize: "calc(var(--u) * 2.2)", fontWeight: 700, color: "var(--pe-dark)", lineHeight: 1.2 }}>{item.title}</div>
            <p className={fps.pointText}>{item.text}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "calc(var(--u) * 2.4)" }}>
        <Points items={nextSteps} cols={3} head="Where next" />
      </div>
    </Frame>
  );
}

export function DirectionsSlide() {
  return (
    <Frame title="Beyond this research" subtitle="Other directions for the same tools" scale={1.05} fill>
      <div className={fps.directionsSplit}>
        <div style={{ position: "relative", display: "grid" }}>
          <span style={{ position: "absolute", top: "calc(var(--u) * -1.1)", right: "calc(var(--u) * 1.2)", zIndex: 2, boxShadow: "0 1px 4px rgba(0,0,0,0.15)", background: "var(--pe-amber-dark)", color: "white", fontSize: "calc(var(--u) * 1.2)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", padding: "calc(var(--u) * 0.3) calc(var(--u) * 0.8)", borderRadius: 999 }}>
            Preliminary
          </span>
          <div className={fps.embed}>
            <DashboardEmbed src={growthDashboard.href} title={growthDashboard.title} image="/images/fps-berlin-2026/dashboard.jpg" />
          </div>
        </div>
        <Points items={directionPoints} />
      </div>
    </Frame>
  );
}

const contacts: { label: string; url: string; Icon: Icon }[] = [
  { label: "vahid@policyengine.org", url: "mailto:vahid@policyengine.org", Icon: IconMail },
  { label: "policyengine.org", url: "https://www.policyengine.org", Icon: IconWorld },
];

const qrCodes: { src: string; url: string; caption: string; alt: string }[] = [
  { src: "/images/fps-berlin-2026/paper-qr.svg", url: sources.ssrn.href, caption: "Read the paper", alt: "QR code linking to the paper on SSRN" },
  { src: "/images/fps-berlin-2026/linkedin-qr.svg", url: sources.linkedin.href, caption: "Connect with me on LinkedIn", alt: "QR code linking to Vahid Ahmadi's LinkedIn profile" },
];

export function ClosingSlide() {
  return (
    <Slide isEnd className={styles.deck}>
      <h1 className={`${styles.closingTitle} font-display font-bold text-center`} style={{ marginTop: "calc(var(--u0) * 4)" }}>
        Thank you
      </h1>
      <p className={`${styles.closingSubtitle} text-center text-white/85`}>Who bears the AI shock?</p>
      <div className={`${styles.closingContacts} grid grid-cols-2 self-center`} style={{ marginTop: "calc(var(--u0) * 2.5)", width: "calc(var(--u0) * 56)" }}>
        {contacts.map(({ label, url, Icon: ContactIcon }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 transition-colors hover:bg-white/20"
          >
            <Badge icon={ContactIcon} size="small" />
            <span className="text-lg font-medium">{label}</span>
          </a>
        ))}
      </div>
      <div className={fps.qrRow}>
        {qrCodes.map((qr) => (
          <a
            key={qr.src}
            className={fps.qrBox}
            href={qr.url}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            <BasePathImage src={qr.src} alt={qr.alt} width={370} height={370} />
            <p>{qr.caption}</p>
          </a>
        ))}
      </div>
    </Slide>
  );
}

// ---------- Former backup slides, now in the main flow ----------

export function IndexBackupSlide() {
  return (
    <Frame
      section="sensitivity"
      title="Backup: five ways to measure AI exposure give a cost of £4–8bn"
      subtitle="The central shock under five exposure measures, one run each, corrected to the same number of people displaced"
      scale={1.05}
    >
      <div className={fps.split}>
        <table className={fps.table}>
          <thead>
            <tr>
              <th>Exposure measure</th>
              <th className={fps.num}>Cost in the run (£bn)</th>
              <th className={fps.num}>Same number displaced (£bn)</th>
            </tr>
          </thead>
          <tbody>
            {indexRows.map((row) => (
              <tr key={row.index} className={row.index.startsWith("Our adjusted") ? fps.rowCentral : ""}>
                <td className={fps.rowName}>{row.index}</td>
                <td className={fps.num}>{row.raw}</td>
                <td className={fps.num}>
                  <strong>{row.adjusted}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Points items={indexPoints} />
      </div>
    </Frame>
  );
}

