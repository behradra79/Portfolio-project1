import Link from "next/link";
import { getProfile } from "@/content";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const { name } = getProfile();
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          {name}
        </Link>
      </div>
    </header>
  );
}
