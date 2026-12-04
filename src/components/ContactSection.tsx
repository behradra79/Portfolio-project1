import { getContactCharacter } from "@/content";
import { ContactCharacter } from "./ContactCharacter";
import { ContactLinks } from "./ContactLinks";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const { bubble } = getContactCharacter();
  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={`container ${styles.inner}`}>
        <h2 id="contact-heading" className={styles.heading}>
          Contact
        </h2>
        <p className={styles.lead}>
          Hiring a Product Owner or Product Manager for streaming? Get in
          touch.
        </p>
        <div className={styles.actions}>
          <ContactCharacter bubble={bubble} />
          <div className={styles.links}>
            <ContactLinks variant="prominent" />
          </div>
        </div>
      </div>
    </section>
  );
}
