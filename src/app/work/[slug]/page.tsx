import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArcSection } from "@/components/ArcSection";
import { OutcomeStatement } from "@/components/OutcomeStatement";
import { Starfield } from "@/components/Starfield";
import { caseStudyHref } from "@/components/caseStudyHref";
import { getDiagram } from "@/components/diagrams/CaseStudyDiagram";
import { pageMetadata } from "@/config/page-metadata";
import {
  getCaseStudies,
  getCaseStudy,
  getNextCaseStudy,
  getProfile,
} from "@/content";
import styles from "./page.module.css";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};
  return pageMetadata({
    title: `${caseStudy.seo.title} · ${getProfile().name}`,
    description: caseStudy.seo.description,
    path: caseStudyHref(caseStudy.slug),
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();
  const next = getNextCaseStudy(caseStudy.slug);
  const diagram = getDiagram(caseStudy.diagram);
  const externalLinks = [
    { label: "Live site", href: caseStudy.links?.liveSite },
    { label: "Source code", href: caseStudy.links?.sourceCode },
  ].filter((link): link is { label: string; href: string } => !!link.href);

  return (
    <article className={`container ${styles.page}`}>
      <Starfield intensity="calm" />
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          <Link href="/#work">Selected work</Link> · Case Study
        </p>
        <h1 className={styles.title}>{caseStudy.title}</h1>
        <p className={styles.summary}>{caseStudy.summary}</p>
        {externalLinks.length > 0 && (
          <ul className={styles.links}>
            {externalLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={styles.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {diagram}

      <ArcSection id="problem" heading="Problem">
        {caseStudy.problem.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ArcSection>

      <ArcSection id="contribution" heading="Contribution">
        {caseStudy.contribution.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ArcSection>

      <ArcSection id="methods-and-tools" heading="Methods & Tools">
        <ul>
          {caseStudy.methodsAndTools.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ArcSection>

      <ArcSection id="outcome" heading="Outcome">
        <ul>
          {caseStudy.outcome.map((statement) => (
            <OutcomeStatement key={statement.text} statement={statement} />
          ))}
        </ul>
      </ArcSection>

      {next && (
        <nav className={styles.next} aria-label="Next Case Study">
          <p className={styles.nextLabel}>Next Case Study</p>
          <Link href={caseStudyHref(next.slug)} className={styles.nextLink}>
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
