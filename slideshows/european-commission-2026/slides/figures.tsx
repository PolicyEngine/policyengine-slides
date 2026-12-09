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
      <span className={styles.laneHead}>Spine survey</span>
      <span className={styles.laneHead}>Added records</span>
      <span className={styles.laneHead}>Donor surveys, imputed</span>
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
  compact = false,
}: {
  rows: TargetRow[];
  totalLabel: string;
  compact?: boolean;
}) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div className={`${styles.targetTable} ${compact ? styles.targetTableCompact : ""}`}>
      <div className={`${styles.targetRow} ${styles.targetHead}`}>
        <span>Targets</span>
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
