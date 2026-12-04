import type { OutcomeStatement as Statement } from "@/content";
import styles from "./OutcomeStatement.module.css";

const TAG_LABELS = {
  qualitative: null,
  scope: "Scope",
  estimate: "Estimated",
} as const satisfies Record<Statement["tag"], string | null>;

/**
 * One Outcome statement. Estimates always carry a visible "Estimated" label
 * and scope statements a "Scope" label; qualitative ones need none.
 */
export function OutcomeStatement({ statement }: { statement: Statement }) {
  const label = TAG_LABELS[statement.tag];
  return (
    <li className={styles.statement} data-tag={statement.tag}>
      {label && <span className={styles.label}>{label}</span>}
      <span>{statement.text}</span>
    </li>
  );
}
