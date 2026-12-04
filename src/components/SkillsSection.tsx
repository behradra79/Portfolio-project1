import { getSkillGroups, type SkillGroup } from "@/content";
import styles from "./SkillsSection.module.css";
import { ToolLogo } from "./ToolLogo";

export function SkillsSection() {
  const groups = getSkillGroups();
  return (
    <section
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <h2 id="skills-heading" className={styles.heading}>
          Skills
        </h2>
        <div className={styles.grid}>
          {groups.map((group, index) => (
            <SkillGroupCard
              key={group.title}
              group={group}
              headingId={`skills-group-${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroupCard({
  group,
  headingId,
}: {
  group: SkillGroup;
  headingId: string;
}) {
  // Tools render as chips (with a logo where one exists); every other group
  // renders as a plain list of concise labels.
  const isChips = group.items.some((item) => item.logo !== undefined);
  return (
    <div className={`${styles.group} ${isChips ? styles.wide : ""}`}>
      <h3 id={headingId} className={styles.groupTitle}>
        {group.title}
      </h3>
      <ul
        aria-labelledby={headingId}
        className={isChips ? styles.chips : styles.list}
      >
        {group.items.map((item) =>
          isChips ? (
            <li key={item.label} className={styles.chip}>
              {item.logo ? (
                <ToolLogo logo={item.logo} className={styles.logo} />
              ) : null}
              <span>{item.label}</span>
            </li>
          ) : (
            <li key={item.label} className={styles.item}>
              {item.label}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
