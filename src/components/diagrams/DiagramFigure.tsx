import { useId, type ReactNode } from "react";
import styles from "./DiagramFigure.module.css";

type Props = {
  /** Visible caption; also the figure's accessible name. */
  readonly caption: string;
  /**
   * Text alternative conveying everything the drawing shows. Read by
   * assistive technology as the figure's description; visually hidden.
   */
  readonly description: string;
  /** The drawing itself. Hidden from assistive technology. */
  readonly children: ReactNode;
};

/**
 * Frame for a Case Study diagram: a figure named by its caption and
 * described by a text alternative, around a decorative drawing.
 */
export function DiagramFigure({ caption, description, children }: Props) {
  const id = useId();
  const captionId = `${id}-caption`;
  const descriptionId = `${id}-description`;
  return (
    <figure
      className={styles.figure}
      aria-labelledby={captionId}
      aria-describedby={descriptionId}
    >
      <div className={styles.drawing} aria-hidden="true">
        {children}
      </div>
      <figcaption id={captionId} className={styles.caption}>
        {caption}
      </figcaption>
      <p id={descriptionId} className="visually-hidden">
        {description}
      </p>
    </figure>
  );
}
