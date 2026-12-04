import Link from "next/link";
import { getProfile } from "@/content";
import styles from "./AboutTeaser.module.css";

/** Short About section on the home page, linking to the full About page. */
export function AboutTeaser() {
  const { about } = getProfile();
  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={`container ${styles.inner}`}>
        <h2 id="about-heading" className={styles.heading}>
          About
        </h2>
        <p className={styles.teaser}>{about.teaser}</p>
        <Link href="/about" className={styles.link}>
          More about me
        </Link>
      </div>
    </section>
  );
}
