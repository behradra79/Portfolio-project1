import { getContactLinks, getProfile } from "@/content";
import styles from "./Hero.module.css";

export function Hero() {
  const profile = getProfile();
  const { email } = getContactLinks();
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.inner}`}>
        <h1 id="hero-heading" className={styles.name}>
          {profile.name}
        </h1>
        <p className={styles.title}>{profile.title}</p>
        <p className={styles.pitch}>{profile.pitch}</p>
        <p className={styles.location}>{profile.location}</p>
        <a className={styles.cta} href={email.href}>
          Email me
        </a>
      </div>
    </section>
  );
}
