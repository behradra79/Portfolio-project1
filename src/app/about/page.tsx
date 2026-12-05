import type { Metadata } from "next";
import { Starfield } from "@/components/Starfield";
import { Timeline } from "@/components/Timeline";
import { pageMetadata } from "@/config/page-metadata";
import {
  getEducationTimeline,
  getProfile,
  getWorkTimeline,
} from "@/content";
import styles from "./page.module.css";

const profile = getProfile();

export const metadata: Metadata = pageMetadata({
  title: `About · ${profile.name}`,
  description:
    "How Behrad Rahmani moved from industrial engineering and data analysis into product management for streaming, with his work and education timelines.",
  path: "/about",
});

export default function AboutPage() {
  const { about } = profile;
  return (
    <div className={`container ${styles.page}`}>
      <Starfield intensity="calm" />
      <header className={styles.intro}>
        <h1 className={styles.title}>About me</h1>
        <p className={styles.subtitle}>
          {profile.title} · {profile.location}
        </p>
        {about.introduction.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </header>

      <section className={styles.section} aria-labelledby="journey-heading">
        <h2 id="journey-heading" className={styles.heading}>
          Learning journey
        </h2>
        {about.learningJourney.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className={styles.section} aria-labelledby="interests-heading">
        <h2 id="interests-heading" className={styles.heading}>
          Interests
        </h2>
        {about.interests.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <div className={styles.timelines}>
        <Timeline
          title="Work"
          headingId="work-heading"
          entries={getWorkTimeline()}
        />
        <Timeline
          title="Education"
          headingId="education-heading"
          entries={getEducationTimeline()}
        />
      </div>
    </div>
  );
}
