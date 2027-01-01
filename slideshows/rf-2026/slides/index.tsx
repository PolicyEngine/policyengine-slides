import { Fragment, type CSSProperties, type ReactNode } from "react";
import {
  IconArrowRight,
  IconAward,
  IconMail,
  IconWorld,
  type Icon,
} from "@tabler/icons-react";
import BasePathImage from "@/components/core/BasePathImage";
import Slide from "@/components/core/Slide";
import { speakers } from "@/lib/speakers";
import { SlideshowProvider, useSlideshowContextSafe } from "@/components/core/SlideshowContext";
import {
  adoption,
  adoptionRoles,
  breakdowns,
  budgetLabel,
  budgetRows,
  budgetRunLabel,
  budgetTabs,
  budgetViews,
  closingLinks,
  compareRows,
  compareShortHeads,
  coverage,
  coverageFacts,
  coverageLabel,
  fits,
  funder,
  grantTiles,
  hbai,
  hbaiFoot,
  hbaiLabel,
  microcosmFlow,
  microcosmFootItems,
  microcosmLabel,
  microcosmResult,
  modelFlow,
  modelFootItems,
  parts,
  questions,
  readiness,
  replication,
  replicationFoot,
  replicationLabel,
  routes,
  sources,
  whoWeAre,
  type PartKey,
  type StatusGroup,
  type Tag,
  type TileItem,
  type WhoUser,
} from "../content";
import Embed from "./Embed";
import { Only, Reveal } from "./Reveal";
import styles from "./deck.module.css";

type Section = PartKey;

/** Staggers an element's entrance when its slide comes on screen. */
/**
 * Shows a reference slide whole: every build step at once, live and in the
 * export. Used in config.ts for slides that are jumped to in discussion.
 */
export function whole<P extends object>(Component: (props: P) => ReactNode) {
  function Whole(props: P) {
    const ctx = useSlideshowContextSafe();
    if (!ctx) return <Component {...props} />;
    return (
      <SlideshowProvider value={{ ...ctx, buildStep: Infinity }}>
        <Component {...props} />
      </SlideshowProvider>
    );
  }
  Whole.displayName = `Whole(${Component.name})`;
  return Whole;
}

const enter = (index: number) => ({ "--i": index }) as CSSProperties;

/** An icon in the teal ink, with no box behind it: the deck's one icon style. */
function Badge({ icon: IconComponent, size }: { icon: Icon; size?: "small" | "large" }) {
  const sizeClass = size === "small" ? styles.badgeSmall : size === "large" ? styles.badgeLarge : "";
  return (
    <span className={`${styles.badge} ${sizeClass}`}>
      <IconComponent stroke={1.75} aria-hidden="true" />
    </span>
  );
}

/** A table's row label with a small bare icon, aligned with the label's first line. */
function RowLabel({ icon: IconComponent, children }: { icon: Icon; children: ReactNode }) {
  return (
    <div className={`${styles.targetTopic} ${styles.rowLabelIcon}`}>
      <IconComponent stroke={1.75} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function StatusTag({ tag }: { tag: Tag }) {
  const tone = tag.tone === "muted" ? styles.tagMuted : tag.tone === "caution" ? styles.tagCaution : "";
  return <span className={`${styles.tag} ${tone}`}>{tag.label}</span>;
}

const bodyScale = (scale: number) => ({ "--u": `calc(var(--u0) * ${scale})` }) as CSSProperties;

/**
 * The talk's parts along the top of a slide, by their short names: the
 * current part in teal, the parts already covered in a lighter grey.
 */
function PartNav({ section }: { section: Section }) {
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
  scale = 1.25,
  fill = false,
}: {
  section: Section;
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Size of the body relative to the deck's base unit. */
  scale?: number;
  /** The body fills the slide from the top, for a live page. */
  fill?: boolean;
}) {
  return (
    <Slide className={styles.deck}>
      <div className={styles.frame}>
        <header className={styles.frameIn}>
          <PartNav section={section} />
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

const columns = (count: number) => ({ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` });

type Step = { icon: Icon; owner?: string; title: string; text: string; code?: string; teal?: boolean };

/**
 * Icon steps joined by arrows on one line. "builds" gives the build step at
 * which each step appears, with the arrow that leads to it.
 */
function Flow({ steps, builds, titleLines }: { steps: Step[]; builds?: number[]; titleLines?: number }) {
  const template = steps.map(() => "minmax(0, 1fr)").join(" auto ");
  return (
    <div className={styles.flow} style={{ gridTemplateColumns: template }}>
      {steps.map((step, index) => {
        const at = builds?.[index] ?? 1;
        return (
          <Fragment key={step.title}>
            {index > 0 && (
              <Reveal step={at} motion="wipe" className={styles.arrow} style={{ gridRow: 1 }}>
                <IconArrowRight stroke={2.2} aria-hidden="true" />
              </Reveal>
            )}
            <Reveal
              step={at}
              ghost
              className={`${styles.step} ${step.teal ? styles.stepTeal : ""} ${builds ? "" : styles.enter}`}
              style={{ gridRow: 1, ...(builds ? {} : enter(index)) }}
            >
              <div className={styles.stepTop}>
                <Badge icon={step.icon} />
                <span className={styles.stepMarks}>
                  <span className={styles.stepIndex}>{index + 1}</span>
                </span>
              </div>
              {step.owner && <p className={styles.owner}>{step.owner}</p>}
              <h2 style={titleLines ? { minHeight: `${1.2 * titleLines}em` } : undefined}>{step.title}</h2>
              <p>{step.text}</p>
              {step.code && <code className={styles.inlineCode}>{step.code}</code>}
            </Reveal>
          </Fragment>
        );
      })}
    </div>
  );
}

type BulletItem = string | { icon: Icon; text: string };

function Bullets({ items }: { items: readonly BulletItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => {
        if (typeof item === "string") return <li key={item}>{item}</li>;
        const ItemIcon = item.icon;
        return (
          <li key={item.text} className={styles.iconItem}>
            <ItemIcon stroke={1.75} aria-hidden="true" />
            {item.text}
          </li>
        );
      })}
    </ul>
  );
}

/** A line under a slide's body, under a hairline. */
function Foot({ children, step = 1, tone }: { children: ReactNode; step?: number; tone?: "caution" }) {
  return (
    <Reveal step={step} className={`${styles.foot} ${tone === "caution" ? styles.footCaution : ""}`}>
      {children}
    </Reveal>
  );
}

type FootItem = { icon: Icon; text: string };

/** A foot as short icon items on one row, with an optional label and muted note. */
function FootItems({ label, items, note, step = 1 }: { label?: string; items: FootItem[]; note?: string; step?: number }) {
  return (
    <Reveal step={step} className={`${styles.foot} ${styles.footItems}`}>
      {label && <span className={styles.footStrong}>{label}</span>}
      {items.map(({ icon: ItemIcon, text }) => (
        <span key={text} className={styles.footItem}>
          <ItemIcon stroke={1.75} aria-hidden="true" />
          {text}
        </span>
      ))}
      {note && <span className={styles.footMuted}>{note}</span>}
    </Reveal>
  );
}

/** A table with horizontal rules only: a header row, then rows that build in groups. */
function Table({
  template,
  heads,
  rows,
  dense = false,
}: {
  template: string;
  heads: ReactNode[];
  rows: { key: string; step: number; cells: ReactNode[]; className?: string; span?: boolean }[];
  dense?: boolean;
}) {
  const rowStyle = { gridTemplateColumns: template };
  return (
    <div className={`${styles.mapTable} ${dense ? styles.mapDense : ""}`}>
      <div className={`${styles.mapRow} ${styles.mapHead}`} style={rowStyle}>
        {heads.map((head, index) => (
          <div key={index}>{head}</div>
        ))}
      </div>
      {rows.map((row) => (
        <Reveal key={row.key} step={row.step} className={`${styles.mapRow} ${row.className ?? ""}`} style={rowStyle}>
          {row.span ? (
            <div style={{ gridColumn: "1 / -1" }}>{row.cells[0]}</div>
          ) : (
            row.cells.map((cell, index) => <div key={index}>{cell}</div>)
          )}
        </Reveal>
      ))}
    </div>
  );
}

// ---------- 1. Title ----------

const coverSpeakers = [
  { ...speakers["vahid-ahmadi"], title: "Research Associate", photo: "/images/rf-2026/vahid-ahmadi.jpg" },
  { ...speakers["max-ghenis"], title: "CEO" },
];

export function TitleSlide() {
  return (
    <Slide isCover>
      <div className="relative z-10 flex flex-col items-center justify-center space-y-10">
        <div className="h-1 w-20 rounded-full bg-white/30" />
        <h1 className="font-display text-center text-6xl font-bold text-white">PolicyEngine UK</h1>
        <p className="text-center text-2xl text-balance text-white opacity-80">
          An open tax and benefit model for policy research
        </p>
        <div className="mt-4 flex items-start justify-center gap-16">
          {coverSpeakers.map((speaker) => (
            <div key={speaker.name} className="flex w-52 shrink-0 flex-col items-center text-center">
              <div className="relative mb-3 h-28 w-28 overflow-hidden rounded-full border-2 border-white/40">
                <BasePathImage src={speaker.photo} alt={speaker.name} fill className="object-cover" />
              </div>
              <p className="text-xl font-semibold text-white">{speaker.name}</p>
              <p className="text-sm font-light text-white/70">{speaker.title}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 text-center text-white opacity-70">
          <p>Resolution Foundation · 4 January 2027</p>
        </div>
      </div>
    </Slide>
  );
}

// ---------- 2. The Nuffield Foundation grants ----------

/** Icon tiles: a short title and at most one short line each. */
function Tiles({ items, count }: { items: readonly TileItem[]; count: number }) {
  return (
    <div className={styles.tiles} style={columns(count)}>
      {items.map((item) => (
        <div key={item.title} className={styles.tile}>
          <item.icon stroke={1.6} aria-hidden="true" />
          <div>
            <p className={styles.tileTitle}>
              {item.title}
              {item.tag && (
                <>
                  {" "}
                  <StatusTag tag={item.tag} />
                </>
              )}
            </p>
            {item.text && <p className={styles.tileText}>{item.text}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function NuffieldSlide() {
  return (
    <Frame section="built" title="What the Nuffield Foundation’s support built" scale={1.15} subtitle="Two grants, and what you can use today">
      <div className={styles.grantCols}>
        {grantTiles.map((grant) => (
          <div key={grant.grant} className={styles.grantCol}>
            <p className={`${styles.rowLabel} ${styles.footItem}`}>
              <IconAward stroke={1.75} aria-hidden="true" />
              {grant.grant} · {grant.meta}
            </p>
            <h2 className={styles.grantName}>“{grant.name}”</h2>
            <Tiles items={grant.tiles} count={1} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ---------- 3. How a run works ----------

export function ModelSlide() {
  return (
    <Frame
      section="built"
      title="PolicyEngine applies the law to a file of households"
      scale={1.25}
      subtitle="Once under current law, once under a reform"
    >
      <Flow steps={modelFlow} />
      <FootItems items={modelFootItems} />
    </Frame>
  );
}

// ---------- 4. The household file ----------

export function MicrocosmBuildSlide() {
  const blocks = [...microcosmFlow, microcosmResult];
  const template = blocks.map(() => "minmax(0, 1fr)").join(" auto ");
  return (
    <Frame
      section="built"
      title="We build the household file from the Family Resources Survey"
      scale={1.12}
      subtitle="Then add top incomes, wealth and spending, and reweight it to official statistics"
    >
      <div className={styles.buildRow} style={{ gridTemplateColumns: template }}>
        {blocks.map((step, index) => {
          const result = index === microcosmFlow.length;
          return (
            <Fragment key={step.title}>
              {index > 0 && (
                <div className={styles.arrow}>
                  <IconArrowRight stroke={2.2} aria-hidden="true" />
                </div>
              )}
              <div className={`${styles.buildStep} ${result ? styles.buildResult : ""}`}>
                <div className={styles.buildTop}>
                  <Badge icon={step.icon} size="large" />
                  {!result && <span className={styles.snakeNumber}>{index + 1}</span>}
                </div>
                <p className={styles.owner}>{step.owner}</p>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
              </div>
            </Fragment>
          );
        })}
      </div>
      <FootItems items={microcosmFootItems} note={microcosmLabel} />
    </Frame>
  );
}

// ---------- 5. Results beside official statistics ----------

const num = (text: ReactNode) => <span className={styles.num}>{text}</span>;

export function ResultsSlide() {
  return (
    <Frame section="results" title={hbai.title} scale={1.03} subtitle={hbai.subtitle}>
      <div className="grid grid-cols-[1fr_1.25fr] items-start gap-[calc(var(--u)*3.2)]">
        <div>
          <p className={`${styles.rowLabel} ${styles.tableLabel}`}>Totals we fit the weights to, 2025</p>
          <Table
            template="2.3fr 1.25fr 0.6fr"
            heads={["", num("Within 10%"), ""]}
            rows={fits.map((row) => ({
              key: row.label,
              step: 1,
              cells: [<strong key="l">{row.label}</strong>, num(row.count), num(row.share)],
            }))}
          />
        </div>
        <div>
          <p className={`${styles.rowLabel} ${styles.tableLabel}`}>HBAI, which we don’t fit to, 2024–25</p>
          <Table
            template="2.3fr 1fr 1fr"
            heads={["", num("DWP"), num("PolicyEngine")]}
            rows={hbai.rows.map((row) => ({
              key: row.label,
              step: 1,
              cells: [
                "sub" in row ? <span key="l" className={styles.subRow}>{row.label}</span> : <strong key="l">{row.label}</strong>,
                num(row.dwp),
                num(<strong>{row.pe}</strong>),
              ],
            }))}
          />
        </div>
      </div>
      <Foot>
        {hbaiFoot}
        <br />
        <span className={styles.footMuted}>{hbaiLabel}</span>
      </Foot>
    </Frame>
  );
}

// ---------- 6. Billing me softly ----------

export function ReplicationSlide() {
  return (
    <Frame
      section="results"
      title="Billing me softly: RF’s figures beside ours"
      scale={1.08}
      subtitle="Two income tests for an energy discount, on annual 2024–25 survey incomes"
    >
      <Table
        template="3.6fr 1fr 1fr"
        heads={["", num("Resolution Foundation"), num("PolicyEngine")]}
        rows={replication.map((row) => ({
          key: row.label,
          step: 1,
          cells: [<RowLabel key="l" icon={row.icon}>{row.label}</RowLabel>, num(row.rf), num(<strong>{row.pe}</strong>)],
        }))}
      />
      <Foot>
        {replicationFoot}
        <br />
        <span className={styles.footMuted}>{replicationLabel}</span>
      </Foot>
    </Frame>
  );
}

// ---------- 7. What is ready ----------

/** Three columns by status, each a list of icon tiles. */
function StatusColumns({ groups }: { groups: readonly StatusGroup[] }) {
  return (
    <div className={styles.statusCols}>
      {groups.map((group, index) => (
        <Reveal key={group.tag.label} step={index + 1} className={styles.statusCol}>
          <StatusTag tag={group.tag} />
          <Tiles items={group.items} count={1} />
        </Reveal>
      ))}
    </div>
  );
}

export function ReadinessSlide() {
  return (
    <Frame section="using" title="What you can run today, and what we could build together" scale={1.08}>
      <StatusColumns groups={readiness} />
    </Frame>
  );
}

// ---------- 8. Ways to run it ----------

export function RoutesSlide() {
  return (
    <Frame section="using" title="An analyst can start without writing Python" scale={1.2} subtitle="Three ways to run the same model">
      <div className={`${styles.cards} ${styles.cardsBoxed}`} style={columns(3)}>
        {routes.map((route) => (
          <div key={route.title} className={`${styles.card} ${styles.cardCompact}`}>
            <div className={styles.cardTitleRow}>
              <Badge icon={route.icon} size="large" />
              <h2>{route.title}</h2>
            </div>
            <p>{route.text}</p>
            {"quote" in route && <p className={styles.routeQuote}>{route.quote}</p>}
            {"code" in route && route.code?.map((line) => <code key={line} className={styles.inlineCode}>{line}</code>)}
            <dl className={`${styles.pairs} ${styles.pairsStacked} ${styles.routeNeeds}`}>
              <div>
                <dt>What it needs</dt>
                <dd>{route.needs}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ---------- 9. A route to running it at RF ----------

export function AdoptionSlide() {
  return (
    <Frame section="using" title="A route to running PolicyEngine at RF" scale={1.02} subtitle="Scope and timing for us to agree">
      <Flow steps={adoption} />
      <div className={`${styles.pilotRoles} grid grid-cols-2 gap-[calc(var(--u)*3)]`}>
        {adoptionRoles.map((role) => (
          <section key={role.title}>
            <p className={`${styles.rowLabel} ${styles.tableLabel}`}>{role.title}</p>
            <Tiles items={role.items} count={1} />
          </section>
        ))}
      </div>
    </Frame>
  );
}

// ---------- 10. Questions ----------

export function QuestionsSlide() {
  return (
    <Frame section="next" title="Questions for you" scale={1.15}>
      <ol className={styles.questions}>
        {questions.map((question, index) => (
          <li key={question.text} className={styles.question}>
            <Badge icon={question.icon} />
            <span className={styles.questionNumber}>{index + 1}</span>
            {question.text}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

// ---------- 11. Closing ----------

export function ClosingSlide() {
  return (
    <Slide isEnd className={styles.deck}>
      <h1 className={`${styles.closingTitle} font-display font-bold text-center`}>Thank you</h1>
      <p className={`${styles.closingSubtitle} text-center text-white/85`}>policyengine.org/uk</p>
      <div className={`${styles.closingContacts} grid w-full max-w-5xl grid-cols-2 self-center`}>
        {closingLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 transition-colors last:col-span-2 last:justify-center hover:bg-white/20"
          >
            <Badge icon={href.startsWith("mailto:") ? IconMail : IconWorld} size="small" />
            <span className="font-medium">{label}</span>
          </a>
        ))}
      </div>
      <a
        href={funder.source.href}
        target="_blank"
        rel="noreferrer"
        onClick={(event) => event.stopPropagation()}
        className={`${styles.closingFunder} self-center`}
      >
        <span>{funder.label}</span>
        <BasePathImage src={funder.logo} alt={funder.name} width={funder.width} height={funder.height} />
      </a>
    </Slide>
  );
}

// ---------- Backup: who uses it ----------

function WhoCards({ users, count }: { users: WhoUser[]; count: number }) {
  return (
    <div className={styles.whoCards} style={columns(count)}>
      {users.map((user) => (
        <a
          key={user.name}
          href={user.source.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className={`${styles.whoCard} pointer-events-auto`}
        >
          {user.logo ? (
            <span className={styles.whoLogo}>
              <BasePathImage
                src={user.logo.src}
                alt=""
                width={160}
                height={80}
                className={user.logo.darken ? styles.logoDarken : undefined}
              />
            </span>
          ) : (
            <user.icon stroke={1.75} aria-hidden="true" />
          )}
          <span className={styles.whoName}>{user.name}</span>
          <span className={styles.whoCaption}>{user.caption}</span>
        </a>
      ))}
    </div>
  );
}

export function WhoSlide() {
  const { facts, government, research, others } = whoWeAre;
  return (
    <Frame
      section="backup"
      title="Who we are"
      scale={1.0}
      subtitle="A non-partisan non-profit building open-source tax-benefit models"
    >
      <Reveal step={1} className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.title} className={styles.fact}>
            <Badge icon={fact.icon} />
            <div>
              <h3>{fact.title}</h3>
              <p>
                {fact.text}
                {"cite" in fact && fact.cite && (
                  <>
                    {" ("}
                    <a
                      href={fact.cite.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className={`${styles.factCite} pointer-events-auto`}
                    >
                      {fact.cite.text}
                    </a>
                    {")"}
                  </>
                )}
              </p>
            </div>
          </div>
        ))}
      </Reveal>
      <div className={styles.whoGroups}>
        <section>
          <p className={styles.rowLabel}>Government and Parliament</p>
          <WhoCards users={government} count={3} />
        </section>
        <section>
          <p className={styles.rowLabel}>Published research using PolicyEngine</p>
          <WhoCards users={research} count={5} />
        </section>
        <section className={styles.whoOthers}>
          <p className={styles.rowLabel}>Other organisations that have used PolicyEngine</p>
          <div className={styles.whoLogos}>
            {others.map((org) => (
              <span key={org.name} className={styles.whoLogoCell}>
                <span className={styles.whoLogoMark}>
                  <BasePathImage
                    src={org.logo.src}
                    alt={`${org.name} logo`}
                    width={160}
                    height={80}
                    className={org.logo.darken ? styles.logoDarken : undefined}
                  />
                </span>
                <span className={styles.whoLogoName}>{org.name}</span>
              </span>
            ))}
          </div>
        </section>
      </div>
    </Frame>
  );
}

// ---------- Backup: coverage ----------

export function CoverageSlide() {
  return (
    <Frame section="backup" title="What the UK model covers" scale={1.08}>
      <div className={`${styles.cards} ${styles.cardsOpen}`} style={{ gridTemplateColumns: "1fr 1.25fr 1.15fr 0.75fr" }}>
        {coverage.map((group) => (
          <div key={group.title} className={`${styles.card} ${styles.cardCompact}`}>
            <div className={styles.cardTitleRow}>
              <Badge icon={group.icon} />
              <h2>{group.title}</h2>
            </div>
            {group.tag && (
              <div className={styles.columnTag}>
                <StatusTag tag={group.tag} />
              </div>
            )}
            <Bullets items={group.items} />
          </div>
        ))}
      </div>
      <FootItems items={coverageFacts} note={coverageLabel} />
    </Frame>
  );
}

// ---------- Backup: breakdowns ----------

export function BreakdownsSlide() {
  return (
    <Frame section="backup" title="How results break down" scale={1.25} subtitle="Standard outputs, and Python for the rest">
      <div className={`${styles.cards} ${styles.cardsOpen}`} style={columns(4)}>
        {breakdowns.map((group) => (
          <div key={group.title} className={`${styles.card} ${styles.cardCompact}`}>
            <div className={styles.cardTitleRow}>
              <Badge icon={group.icon} />
              <h2>{group.title}</h2>
            </div>
            <ul className={`${styles.list} ${styles.breakdownList}`}>
              {group.items.map((item) => (
                <li key={item.text}>
                  {item.text}
                  {item.tag && <StatusTag tag={item.tag} />}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

// ---------- Backup: the Autumn Budget 2026 dashboard ----------

function BudgetCard() {
  const address = new URL(sources.budgetDashboard.href);
  return (
    <div className={styles.dashCard}>
      <div className={styles.embedBar}>
        <span className={styles.embedAddress}>
          <IconWorld stroke={1.8} aria-hidden="true" />
          {address.host}
        </span>
      </div>
      <div className={styles.dashBody}>
        <h2 className={styles.figureTitle}>On the live page</h2>
        <div className={styles.dashFeatures}>
          {budgetTabs.map((feature) => (
            <div key={feature.title} className={styles.mini}>
              <Badge icon={feature.icon} size="large" />
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.targetsFoot}>
          <a href={sources.budgetDashboard.href}>
            {address.host}
            {address.pathname}
          </a>
          {" · "}
          {budgetRunLabel}
        </p>
      </div>
    </div>
  );
}

export function BudgetDashboardSlide() {
  return (
    <Frame
      section="backup"
      title="The Autumn Budget 2026 dashboard, by constituency"
      scale={1.1}
      fill
      subtitle="Budget measures by constituency, age and income · 25 October 2026 build"
    >
      <Only when="live">
        <Embed href={sources.budgetDashboard.href} title={sources.budgetDashboard.label} views={budgetViews} />
      </Only>
      <Only when="export">
        <BudgetCard />
      </Only>
    </Frame>
  );
}

// ---------- Backup: the seven Budget costings beside official estimates ----------

const money = (value: number) => `${value < 0 ? "−" : ""}£${Math.abs(value).toLocaleString("en-GB")}m`;

export function CostingsSlide() {
  return (
    <Frame section="backup" title="Our Autumn Budget 2026 costings beside official estimates" scale={1.02} subtitle="Effect on the public finances, by measure; a minus sign is a cost">
      <Table
        dense
        template="2fr 0.8fr 1fr 1fr 0.7fr 3.6fr"
        heads={["", "Year", num("PolicyEngine"), num("Official"), num("Ratio"), "Main reason for the gap"]}
        rows={budgetRows.map((row) => ({
          key: row.measure,
          step: 1,
          cells: [
            <RowLabel key="l" icon={row.icon}>{row.measure.replace(/[*†‡]$/, "")}</RowLabel>,
            row.year,
            num(<strong>{money(row.pe)}</strong>),
            num(money(row.obr)),
            num(`${Math.round((100 * row.pe) / row.obr)}%`),
            <span key="r" className={styles.reasonCell}>{row.reason}</span>,
          ],
        }))}
      />
      <Foot>
        <span className={styles.footMuted}>{budgetLabel}</span>
      </Foot>
    </Frame>
  );
}

// ---------- Backup: three UK models ----------

export function CompareSlide() {
  return (
    <Frame
      section="backup"
      title="Three UK tax-benefit models"
      scale={1.02}
      subtitle="The IPPR column uses published sources, including RF’s own reports. Please correct us"
    >
      <div className={styles.cmp}>
        <span />
        {compareShortHeads.map((head, index) => (
          <span key={head} className={`${styles.cmpHead} ${index === 0 ? styles.cmpHeadPe : ""}`}>
            {head}
          </span>
        ))}
        {compareRows.map((row) => (
          <Fragment key={row.label}>
            <span className={styles.cmpLabel}>
              <row.icon stroke={1.75} aria-hidden="true" />
              {row.label}
            </span>
            {row.cells.map((cell, index) => (
              <span key={index} className={`${styles.cmpCell} ${index === 0 ? styles.cmpCellPe : ""}`}>
                {cell}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </Frame>
  );
}
