import { DiagramFigure } from "./DiagramFigure";
import styles from "./diagrams.module.css";

const STAGES = [
  { name: "Data files", detail: "Typed content in TypeScript" },
  { name: "Pages", detail: "Generated statically with Next.js" },
  { name: "Deploy", detail: "Tested in GitHub Actions, served by Vercel" },
] as const;

/** How this site is built: data files → pages → deploy. */
export function PortfolioBuildDiagram() {
  return (
    <DiagramFigure
      caption="How this site is built: data files, then pages, then deploy."
      description="Diagram of how this site is built, in three stages. Data files: the content lives in typed TypeScript data files. Pages: Next.js generates the pages statically from those files. Deploy: the site is tested in GitHub Actions and served by Vercel."
    >
      <ol className={styles.pipeline}>
        {STAGES.map(({ name, detail }, index) => (
          <li key={index} className={styles.stage}>
            <span className={styles.stageName}>{name}</span>
            <span className={styles.stageDetail}>{detail}</span>
          </li>
        ))}
      </ol>
    </DiagramFigure>
  );
}
