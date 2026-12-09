import katex from "katex";
import {
  distances,
  frameEntities,
  frameOperators,
  frameProperties,
  imputationSteps,
  l0Arms,
  pipelineStages,
  supportLanes,
  surveyGaps,
  type AreaRow,
  type TargetRow,
} from "../content";
import styles from "./deck.module.css";

const numberFormat = new Intl.NumberFormat("en-GB");

/** Display or inline maths, rendered once by KaTeX. */
export function MathBlock({ tex, inline = false }: { tex: string; inline?: boolean }) {
  const html = katex.renderToString(tex, {
    displayMode: !inline,
    throwOnError: false,
    strict: "ignore",
  });
  // KaTeX's output for a fixed string written in this deck.
  if (inline) {
    // eslint-disable-next-line react/no-danger
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  }
  // eslint-disable-next-line react/no-danger
  return <div className="katex-fit" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Survey estimates as a share of their benchmark, with the benchmark at 100%. */
export function SurveyGapChart() {
  return (
    <div className={styles.gap} role="img" aria-label="Survey estimates as a share of administrative or national-accounts benchmarks">
      {surveyGaps.map((row) => (
        <div key={row.label} className={styles.gapRow}>
          <div className={styles.gapLabel}>
            <strong>{row.label}</strong>
            <span>{row.sub}</span>
          </div>
          <div className={styles.gapTrack}>
            <div className={styles.gapFill} style={{ width: `${row.share}%` }} />
            <span className={styles.gapValue} style={{ left: `${row.share}%` }}>
              {row.share}%
            </span>
            <div className={styles.gapBench} />
          </div>
        </div>
      ))}
      <div className={styles.gapAxis}>
        <span />
        <div>
          <span style={{ left: "0%" }}>0%</span>
          <span style={{ left: "50%" }}>50%</span>
          <span style={{ left: "100%" }}>Benchmark = 100%</span>
        </div>
      </div>
    </div>
  );
}

export function FrameDiagram() {
  return (
    <div className={styles.frameDiagram}>
      <div className={styles.frameBox}>
        <p className={styles.frameLabel}>The frame</p>
        <div className={styles.entities}>
          {frameEntities.map((entity) => (
            <div key={entity.name} className={styles.entity}>
              <strong>{entity.name}</strong>
              <span>{entity.text}</span>
            </div>
          ))}
        </div>
        <div className={styles.frameProps}>
          {frameProperties.map((item) => (
            <div key={item.title} className={styles.frameProp}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.frameArrow} aria-hidden="true" />
      <div>
        <p className={styles.frameLabel}>Operators on the frame</p>
        <div className={styles.operators}>
          {frameOperators.map((operator) => (
            <div key={operator.name} className={styles.operator}>
              <strong>{operator.name}</strong>
              <span>{operator.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PipelineGraph() {
  return (
    <div className={styles.pipeline}>
      <div className={styles.pipelineHeader}>
        <span>Inputs</span>
        <span>Released file</span>
      </div>
      <div className={styles.pipelineGrid}>
        {pipelineStages.map((stage) => (
          <div key={`${stage.title}-sources`} className={styles.sourceBox}>
            {stage.sources.map((source) => (
              <span key={source}>{source}</span>
            ))}
          </div>
        ))}
        {pipelineStages.map((stage) => (
          <div key={`${stage.title}-feed`} className={styles.feed} aria-hidden="true" />
        ))}
        {pipelineStages.map((stage, index) => (
          <div
            key={stage.title}
            className={`${styles.stageBox} ${index === pipelineStages.length - 1 ? styles.stageBoxLast : ""}`}
          >
            <span className={styles.stageNumber}>{index + 1}</span>
            <h2>{stage.title}</h2>
            <p>{stage.adds}</p>
          </div>
        ))}
      </div>
      <p className={styles.pipelineFooter}>
        <strong>Imputation adds columns; calibration and selection change weights.</strong> No stage
        writes a target value into a record.
      </p>
    </div>
  );
}

export function SupportLanes() {
  return (
    <div className={styles.lanes}>
      <span />
      <span className={styles.laneHead}>Spine surveys</span>
      <span className={styles.laneHead}>Added records</span>
      <span className={styles.laneHead}>Donor sources, imputed</span>
      <span />
      <span className={styles.laneHead}>Output</span>
      {supportLanes.map((lane) => (
        <div key={lane.country} className={styles.laneRow}>
          <div className={styles.laneName}>{lane.country}</div>
          <div className={`${styles.laneBox} ${styles.laneSpine}`}>
            <div className={styles.laneItem}>
              <strong>{lane.spine[0]}</strong>
              <span>{lane.spine[1]}</span>
            </div>
          </div>
          <div className={styles.laneBox}>
            <div className={styles.laneItem}>
              <strong>{lane.added[0]}</strong>
              <span>{lane.added[1]}</span>
            </div>
          </div>
          <div className={`${styles.laneBox} ${styles.laneDonors}`}>
            {lane.donors.map(([name, adds]) => (
              <div key={name} className={styles.laneDonor}>
                <strong>{name}</strong>
                <span>{adds}</span>
              </div>
            ))}
          </div>
          <div className={styles.laneArrow} aria-hidden="true" />
          <div className={styles.laneOut}>{lane.output}</div>
        </div>
      ))}
    </div>
  );
}

export function ImputationFlow() {
  return (
    <div className={styles.flow}>
      {imputationSteps.map((step, index) => (
        <div key={step.title} className={styles.flowCell}>
          <div
            className={`${styles.flowStep} ${index === 0 ? styles.flowStepFirst : ""} ${
              index === imputationSteps.length - 1 ? styles.flowStepLast : ""
            }`}
          >
            <span className={styles.flowNumber}>{index + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </div>
          {index < imputationSteps.length - 1 && (
            <div className={styles.flowArrow} aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}

export function L0Bars() {
  const max = 25;
  return (
    <div className={styles.bars}>
      <div className={styles.barAxis}>
        <span>Method</span>
        <span>Records</span>
        <span>Capped weighted calibration loss, 32,633 targets</span>
      </div>
      {l0Arms.map((arm) => (
        <div key={arm.label} className={`${styles.bar} ${arm.best ? styles.barBest : ""}`}>
          <span className={styles.barLabel}>{arm.label}</span>
          <span className={styles.barRecords}>{arm.records}</span>
          <div className={styles.barTrack}>
            <div className={styles.barFill} style={{ width: `${(arm.loss / max) * 100}%` }} />
            <span className={styles.barValue}>{arm.loss.toFixed(2)}%</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TargetTable({
  rows,
  totalLabel,
  heading = "Targets",
  compact = false,
}: {
  rows: TargetRow[];
  totalLabel: string;
  heading?: string;
  compact?: boolean;
}) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div className={`${styles.targetTable} ${compact ? styles.targetTableCompact : ""}`}>
      <div className={`${styles.targetRow} ${styles.targetHead}`}>
        <span>{heading}</span>
        <span>Published by</span>
        <span className={styles.targetCount}>Count</span>
      </div>
      {rows.map((row) => (
        <div key={row.family} className={styles.targetRow}>
          <span className={styles.targetFamily}>{row.family}</span>
          <span className={styles.targetSource}>{row.source}</span>
          <span className={styles.targetCount}>{numberFormat.format(row.count)}</span>
        </div>
      ))}
      <div className={`${styles.targetRow} ${styles.targetTotal}`}>
        <span>{totalLabel}</span>
        <span />
        <span className={styles.targetCount}>{numberFormat.format(total)}</span>
      </div>
    </div>
  );
}

/** Targets in a local-area file, by geography level. */
export function AreaTable({ rows, totalLabel }: { rows: AreaRow[]; totalLabel: string }) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div className={`${styles.targetTable} ${styles.targetTableCompact} ${styles.areaTable}`}>
      <div className={`${styles.targetRow} ${styles.targetHead}`}>
        <span>Level</span>
        <span className={styles.targetCount}>Areas</span>
        <span className={styles.targetCount}>Targets</span>
      </div>
      {rows.map((row) => (
        <div key={row.level} className={styles.targetRow}>
          <span>
            <span className={styles.targetFamily}>{row.level}</span>
            <span className={styles.areaDetail}>{row.detail}</span>
          </span>
          <span className={styles.targetCount}>{numberFormat.format(row.areas)}</span>
          <span className={styles.targetCount}>{numberFormat.format(row.count)}</span>
        </div>
      ))}
      <div className={`${styles.targetRow} ${styles.targetTotal}`}>
        <span>{totalLabel}</span>
        <span />
        <span className={styles.targetCount}>{numberFormat.format(total)}</span>
      </div>
    </div>
  );
}

/**
 * The population-view harness, after the imputation paper's figure: wealth
 * imputed from the SCF onto the CPS, scored against an SCF holdout.
 */
export function HarnessSchematic() {
  const arrow = "url(#harness-arrow)";
  return (
    <svg
      className={styles.harness}
      viewBox="0 0 640 328"
      role="img"
      aria-label="The population-view harness. One population is observed through two survey views, the SCF (demographics and wealth) and the CPS (demographics and income). The SCF is split into a donor split, 80%, and a holdout, 20%, which nothing upstream uses. The donor split imputes wealth onto CPS records to make a candidate file. The candidate, seen through the SCF view, is scored against the holdout on energy distance, coverage, classifier AUC and a tail block; the donor split is scored too, as the noise floor."
    >
      <defs>
        <marker
          id="harness-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" className={styles.hsHead} />
        </marker>
      </defs>

      <rect x="190" y="2" width="260" height="46" rx="6" className={styles.hsBox} />
      <text x="320" y="21" className={styles.hsTitle}>One population</text>
      <text x="320" y="38" className={styles.hsText}>demographics, income, wealth, …</text>

      <line x1="255" y1="48" x2="150" y2="82" className={styles.hsLine} markerEnd={arrow} />
      <line x1="385" y1="48" x2="490" y2="82" className={styles.hsLine} markerEnd={arrow} />
      <text x="320" y="70" className={styles.hsLabel}>observed through</text>

      <rect x="1" y="82" width="290" height="48" rx="6" className={styles.hsBox} />
      <text x="146" y="101" className={styles.hsTitle}>SCF view</text>
      <text x="146" y="118" className={styles.hsText}>demographics and wealth, SCF weights</text>
      <rect x="349" y="82" width="290" height="48" rx="6" className={styles.hsBox} />
      <text x="494" y="101" className={styles.hsTitle}>CPS view</text>
      <text x="494" y="118" className={styles.hsText}>demographics and income, CPS weights</text>

      <line x1="110" y1="130" x2="66" y2="168" className={styles.hsLine} markerEnd={arrow} />
      <line x1="182" y1="130" x2="208" y2="168" className={styles.hsLine} markerEnd={arrow} />
      <text x="80" y="154" className={`${styles.hsLabel} ${styles.hsEnd}`}>20%</text>
      <text x="203" y="154" className={`${styles.hsLabel} ${styles.hsStart}`}>80%</text>
      <line x1="494" y1="130" x2="494" y2="168" className={styles.hsLine} markerEnd={arrow} />

      <rect x="1" y="168" width="130" height="58" rx="6" className={styles.hsBox} />
      <text x="66" y="188" className={styles.hsTitle}>Holdout</text>
      <text x="66" y="204" className={styles.hsText}>20% of the SCF,</text>
      <text x="66" y="218" className={styles.hsText}>never used upstream</text>
      <rect x="146" y="168" width="130" height="58" rx="6" className={styles.hsBox} />
      <text x="211" y="188" className={styles.hsTitle}>Donor split</text>
      <text x="211" y="204" className={styles.hsText}>80% of the SCF</text>

      <line x1="276" y1="197" x2="349" y2="197" className={styles.hsLine} markerEnd={arrow} />
      <text x="312" y="190" className={styles.hsLabel}>imputes</text>
      <text x="312" y="211" className={styles.hsLabel}>wealth</text>

      <rect x="349" y="168" width="290" height="58" rx="6" className={`${styles.hsBox} ${styles.hsAccent}`} />
      <text x="494" y="188" className={styles.hsTitle}>Candidate file</text>
      <text x="494" y="204" className={styles.hsText}>real CPS demographics and weights,</text>
      <text x="494" y="218" className={styles.hsText}>with wealth imputed from the donor split</text>

      <line x1="66" y1="226" x2="66" y2="270" className={styles.hsLine} markerEnd={arrow} />
      <line
        x1="211"
        y1="226"
        x2="211"
        y2="270"
        className={`${styles.hsLine} ${styles.hsDashed}`}
        markerEnd={arrow}
      />
      <text x="219" y="252" className={`${styles.hsLabel} ${styles.hsStart}`}>scored too: the noise floor</text>
      <line x1="494" y1="226" x2="494" y2="270" className={styles.hsLine} markerEnd={arrow} />
      <text x="502" y="245" className={`${styles.hsLabel} ${styles.hsStart}`}>seen through</text>
      <text x="502" y="259" className={`${styles.hsLabel} ${styles.hsStart}`}>the SCF view</text>

      <rect x="1" y="270" width="638" height="56" rx="6" className={`${styles.hsBox} ${styles.hsAccent}`} />
      <text x="320" y="292" className={styles.hsTitle}>
        Scored in the SCF view&apos;s own variables, against the holdout
      </text>
      <text x="320" y="313" className={styles.hsBlocks}>
        energy distance · coverage · classifier AUC · tail block
      </text>
    </svg>
  );
}

export function DistanceAxis() {
  return (
    <div>
      <div className={styles.distance}>
        {distances.map((stop) => (
          <div key={stop.place} className={styles.distanceStop}>
            <strong>{stop.place}</strong>
            <span>{stop.role}</span>
            <span className={`${styles.chip} ${styles.distanceChip}`}>{stop.status}</span>
          </div>
        ))}
      </div>
      <div className={styles.distanceCaption}>
        <span>Small shift</span>
        <span>Large shift</span>
      </div>
    </div>
  );
}
