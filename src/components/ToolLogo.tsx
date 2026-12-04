import {
  siClaude,
  siConfluence,
  siFigma,
  siJira,
  siPython,
  type SimpleIcon,
} from "simple-icons";
import type { SkillLogo } from "@/content";

// Named imports only, so the bundler keeps just these five icons.
// simple-icons is pinned to an exact version in package.json because icons
// can be removed in major releases (see docs/research/skill-logos.md).
const ICONS: Record<SkillLogo, SimpleIcon> = {
  jira: siJira,
  confluence: siConfluence,
  figma: siFigma,
  python: siPython,
  claude: siClaude,
};

/**
 * A monochrome tool logo. Decorative: the tool's name next to it is the
 * accessible label, so the SVG is hidden from assistive technology.
 */
export function ToolLogo({
  logo,
  className,
}: {
  logo: SkillLogo;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={ICONS[logo].path} />
    </svg>
  );
}
