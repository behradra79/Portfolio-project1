import { getProfile } from "@/content";
import { ContactLinks } from "./ContactLinks";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const { name } = getProfile();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>{name}</p>
        <ContactLinks variant="compact" />
      </div>
    </footer>
  );
}
