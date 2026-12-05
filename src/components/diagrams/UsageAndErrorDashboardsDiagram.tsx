import { DiagramFigure } from "./DiagramFigure";
import styles from "./diagrams.module.css";

/** Relative bar lengths for a ranked chart's shape; never shown as values. */
const RANKED_SHAPE = ["s100", "s80", "s62", "s45", "s30"] as const;
const ERROR_GROUPS = ["Device", "Region", "Network"] as const;
/** Mixed tile strengths to suggest a comparison grid; never shown as values. */
const TILE_SHAPE = ["t3", "t1", "t2", "t1", "t3", "t2", "t2", "t1", "t3"] as const;

/** Two conceptual dashboard frames with no data values. */
export function UsageAndErrorDashboardsDiagram() {
  return (
    <DiagramFigure
      caption="The two dashboards, drawn conceptually with no values."
      description="Diagram of two conceptual dashboard frames, drawn without any values. The first, titled Watch time by channel / show / genre, is a ranked bar chart with the most-watched content at the top. The second, titled Errors by device / region / network, is a grid comparing how often errors occur across devices, regions and networks. The shapes show the kind of view only; no values or data are shown."
    >
      <div className={styles.dashboards}>
        <div className={styles.frame}>
          <p className={styles.frameTitle}>
            Watch time by channel / show / genre
          </p>
          <div className={styles.bars}>
            {RANKED_SHAPE.map((size, index) => (
              <span key={index} className={`${styles.bar} ${styles[size]}`} />
            ))}
          </div>
        </div>
        <div className={styles.frame}>
          <p className={styles.frameTitle}>
            Errors by device / region / network
          </p>
          <div className={styles.tiles}>
            {ERROR_GROUPS.map((group, index) => (
              <span key={index} className={styles.tileHeader}>
                {group}
              </span>
            ))}
            {TILE_SHAPE.map((strength, index) => (
              <span
                key={index}
                className={`${styles.tile} ${styles[strength]}`}
              />
            ))}
          </div>
        </div>
      </div>
    </DiagramFigure>
  );
}
