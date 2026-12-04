import { getContactLinks } from "@/content";
import styles from "./ContactLinks.module.css";

type Props = {
  /** "prominent" for the Contact section, "compact" for the footer. */
  variant?: "prominent" | "compact";
};

/** Email (primary), LinkedIn and, once configured, the CV. */
export function ContactLinks({ variant = "prominent" }: Props) {
  const { email, linkedIn, cv } = getContactLinks();
  return (
    <ul className={`${styles.list} ${styles[variant]}`}>
      <li>
        <a className={styles.primary} href={email.href}>
          {variant === "prominent"
            ? `${email.label} ${email.address}`
            : email.label}
        </a>
      </li>
      <li>
        <a
          className={styles.secondary}
          href={linkedIn.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {linkedIn.label}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </li>
      {cv && (
        <li>
          <a
            className={styles.secondary}
            href={cv.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cv.label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  );
}
