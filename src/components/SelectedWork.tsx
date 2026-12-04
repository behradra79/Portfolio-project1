import { getCaseStudies } from "@/content";
import { CaseStudyCard } from "./CaseStudyCard";
import styles from "./SelectedWork.module.css";

/** Home-page "Selected work" section: one card per Case Study, in order. */
export function SelectedWork() {
  const caseStudies = getCaseStudies();
  return (
    <section id="work" className={styles.work} aria-labelledby="work-heading">
      <div className={`container ${styles.inner}`}>
        <h2 id="work-heading" className={styles.heading}>
          Selected work
        </h2>
        <ul className={styles.grid}>
          {caseStudies.map((caseStudy) => (
            <li key={caseStudy.slug}>
              <CaseStudyCard caseStudy={caseStudy} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
