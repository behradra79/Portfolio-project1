import type { Metadata } from "next";
import Link from "next/link";
import { pageTitle } from "@/config/page-metadata";
import { getProfile } from "@/content";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: pageTitle("Page not found"),
  description: `This page doesn't exist on ${getProfile().name}'s portfolio. Head back to the home page for his Case Studies.`,
  robots: { index: false },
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
