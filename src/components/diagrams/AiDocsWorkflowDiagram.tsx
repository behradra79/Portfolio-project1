import { DiagramFigure } from "./DiagramFigure";
import styles from "./diagrams.module.css";

/**
 * Timeline comparing manual drafting with AI-assisted drafting plus human
 * review. The only diagram with figures; each row carries "Estimated".
 * Bar lengths are drawn on a 4-hour scale.
 */
export function AiDocsWorkflowDiagram() {
  return (
    <DiagramFigure
      caption="Time per Operator Guide: manual drafting compared with AI draft plus human review."
      description="Timeline comparing the time to produce one Operator Guide, with both durations estimated. Manual drafting takes an estimated 3–4 hours. An AI-assisted draft followed by 30 minutes of human review takes an estimated 90 minutes in total."
    >
      <div className={styles.timeline}>
        <div className={styles.timelineRow} data-estimate-row>
          <p className={styles.timelineLabel}>
            <span>Manual drafting · ~3–4 h</span>
            <span className={styles.estimate}>Estimated</span>
          </p>
          <div className={styles.track}>
            <span className={`${styles.segment} ${styles.manual}`} />
            <span className={`${styles.segment} ${styles.manualRange}`} />
          </div>
        </div>
        <div className={styles.timelineRow} data-estimate-row>
          <p className={styles.timelineLabel}>
            <span>AI draft + 30 min human review · ~90 min</span>
            <span className={styles.estimate}>Estimated</span>
          </p>
          <div className={styles.track}>
            <span className={`${styles.segment} ${styles.aiDraft}`} />
            <span className={`${styles.segment} ${styles.review}`} />
          </div>
        </div>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.swatch} ${styles.manual}`} />
            Manual drafting
          </li>
          <li>
            <span className={`${styles.swatch} ${styles.aiDraft}`} />
            AI draft
          </li>
          <li>
            <span className={`${styles.swatch} ${styles.review}`} />
            Human review
          </li>
        </ul>
      </div>
    </DiagramFigure>
  );
}
