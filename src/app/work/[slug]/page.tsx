import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArcSection } from "@/components/ArcSection";
import { OutcomeStatement } from "@/components/OutcomeStatement";
import { Starfield } from "@/components/Starfield";
import { getCaseStudies, getCaseStudy, getProfile } from "@/content";
import styles from "./page.module.css";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) return {};
  return {
    title: `${caseStudy.seo.title} · ${getProfile().name}`,
    description: caseStudy.seo.description,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const caseStudy = getCaseStudy((await params).slug);
  if (!caseStudy) notFound();

  return (
    <article className={`container ${styles.page}`}>
      <Starfield intensity="calm" />
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          <Link href="/#work">Selected work</Link> · Case Study
        </p>
        <h1 className={styles.title}>{caseStudy.title}</h1>
        <p className={styles.summary}>{caseStudy.summary}</p>
      </header>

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
    </article>
  );
}
