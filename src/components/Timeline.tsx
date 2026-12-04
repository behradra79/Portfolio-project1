import type { TimelineEntry } from "@/content";
import styles from "./Timeline.module.css";

type TimelineProps = {
  /** Visible heading; also names the region for assistive technology. */
  readonly title: string;
  /** Unique id for the heading, used to label the region. */
  readonly headingId: string;
  /** Entries in display order (the content module returns newest first). */
  readonly entries: readonly TimelineEntry[];
};

/** A titled, vertical list of roles or studies with their years. */
export function Timeline({ title, headingId, entries }: TimelineProps) {
  return (
    <section className={styles.timeline} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      <ol className={styles.list}>
        {entries.map((entry) => (
          <li
            key={`${entry.organisation}-${entry.role}-${entry.years}`}
            className={styles.entry}
          >
            <span className={styles.years}>{entry.years}</span>
            <span className={styles.role}>{entry.role}</span>
            <span className={styles.organisation}>{entry.organisation}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
