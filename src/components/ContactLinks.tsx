import { getContactLinks } from "@/content";
import { ExternalLink } from "./ExternalLink";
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
        <ExternalLink className={styles.secondary} href={linkedIn.href}>
          {linkedIn.label}
        </ExternalLink>
      </li>
      {cv && (
        <li>
          <ExternalLink className={styles.secondary} href={cv.href}>
            {cv.label}
          </ExternalLink>
        </li>
      )}
    </ul>
  );
}
