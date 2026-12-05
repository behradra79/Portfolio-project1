import { DiagramFigure } from "./DiagramFigure";
import styles from "./diagrams.module.css";

const STEPS = ["Browse", "Package detail", "Purchase", "Access"] as const;
const LANES = ["Smart TV", "Web", "Mobile"] as const;

/** The Viewer journey through the TV Store, one lane per platform. */
export function TvStoreJourneyDiagram() {
  return (
    <DiagramFigure
      caption="The Viewer journey through the TV Store, mapped in three platform lanes."
      description={`Diagram of the Viewer journey through the TV Store: ${STEPS.join(", then ")}. The same four steps are drawn in three parallel lanes, one each for Smart TV, web and mobile. A marker under each step shows where the platform differences between the lanes were compared and documented side by side.`}
    >
      <div className={styles.journey}>
        {LANES.map((lane, laneIndex) => (
          <div key={laneIndex} className={styles.lane}>
            <span className={styles.laneLabel}>{lane}</span>
            <ol className={styles.steps}>
              {STEPS.map((step, index) => (
                <li key={index} className={styles.step}>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        ))}
        <div className={`${styles.lane} ${styles.diffLane}`}>
          <span className={styles.laneLabel}>Compared</span>
          <ol className={styles.steps}>
            {STEPS.map((_step, index) => (
              <li key={index} className={styles.diff}>
                <span className={styles.diffMark}>≠</span> differences
              </li>
            ))}
          </ol>
        </div>
      </div>
    </DiagramFigure>
  );
}
