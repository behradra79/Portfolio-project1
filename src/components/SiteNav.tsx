"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./SiteNav.module.css";

type ExternalLink = { readonly label: string; readonly href: string };

type Props = {
  /** LinkedIn and, once configured, the CV. */
  externalLinks: readonly ExternalLink[];
};

// Absolute "/#..." hrefs so section links also work from other pages.
const NAV_ITEMS = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/about" },
] as const;

const CONTACT = { label: "Contact", href: "/#contact" } as const;

/**
 * Main navigation. A plain bar on wide screens; on narrow screens the same
 * links sit behind a disclosure button that closes on navigation and Escape.
 */
export function SiteNav({ externalLinks }: Props) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (navRef.current?.contains(document.activeElement)) {
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav ref={navRef} aria-label="Main" className={styles.nav}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.toggleIcon} aria-hidden="true" />
        Menu
      </button>
      <div id={menuId} className={styles.menu} data-open={open}>
        <ul className={styles.items}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link className={styles.link} href={item.href} onClick={close}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              className={styles.contact}
              href={CONTACT.href}
              onClick={close}
            >
              {CONTACT.label}
            </Link>
          </li>
        </ul>
        {externalLinks.length > 0 && (
          <ul className={styles.external}>
            {externalLinks.map((link) => (
              <li key={link.href}>
                <a
                  className={styles.link}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
