import Link from "next/link";
import { getContactLinks, getProfile } from "@/content";
import { SiteNav } from "./SiteNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const { name } = getProfile();
  const { linkedIn, cv } = getContactLinks();
  const externalLinks = (cv ? [linkedIn, cv] : [linkedIn]).map(
    ({ label, href }) => ({ label, href }),
  );
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          {name}
        </Link>
        <SiteNav externalLinks={externalLinks} />
      </div>
    </header>
  );
}
