import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found · Behrad Rahmani",
};

export default function NotFound() {
  return (
    <section className={`container ${styles.notFound}`}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 className={styles.heading}>Page not found</h1>
      <p className={styles.text}>
        This page drifted out of orbit. The link may be old or mistyped.
      </p>
      <Link href="/" className={styles.home}>
        Back to the home page
      </Link>
    </section>
  );
}
