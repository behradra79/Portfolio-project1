import Link from "next/link";
import type { CaseStudy } from "@/content";
import { caseStudyHref } from "./caseStudyHref";
import styles from "./CaseStudyCard.module.css";

type Props = {
  readonly caseStudy: Pick<CaseStudy, "slug" | "title" | "summary">;
};

/** Home-page card: title (linking to the Case Study) and one-line summary. */
export function CaseStudyCard({ caseStudy }: Props) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>
        <Link href={caseStudyHref(caseStudy.slug)} className={styles.link}>
          {caseStudy.title}
        </Link>
      </h3>
      <p className={styles.summary}>{caseStudy.summary}</p>
      <span className={styles.more} aria-hidden="true">
        Read the Case Study →
      </span>
    </article>
  );
}
