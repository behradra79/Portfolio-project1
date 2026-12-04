import type { ReactNode } from "react";
import styles from "./ArcSection.module.css";

type Props = {
  /** Stable id for the section's heading, e.g. "problem". */
  readonly id: string;
  /** The Arc part's name: Problem, Contribution, Methods & Tools or Outcome. */
  readonly heading: string;
  readonly children: ReactNode;
};

/** One part of a Case Study's Arc, as a labelled region with an h2. */
export function ArcSection({ id, heading, children }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {heading}
      </h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
