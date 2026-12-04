# 01: Walking skeleton: hero, contact basics and CI

**What to build:** A deployable home page where a recruiter sees Behrad's name, title ("Associate Product Manager · OTT & IPTV"), one-sentence pitch and location line, and can email him in one click. A plain Contact section (email primary, LinkedIn secondary; CV link hidden until a PDF is configured) and a footer with the same links. Sets up the foundations every later ticket builds on: Next.js App Router with strict TypeScript and static output, dark-only design tokens meeting WCAG 2.2 AA contrast, Poppins (headings) and Inter (body) via Next's font optimisation, the content module with its read-only interface for profile and contact data, Vitest, Playwright against a production build, a CI workflow, and a README stub. See the spec (`.scratch/portfolio/spec.md`) and GLOSSARY.md for vocabulary.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Home page renders the hero with name, title, pitch, location line and an "Email me" button
- [ ] Contact section and footer show email and LinkedIn; the CV link is absent while no PDF is configured
- [ ] Profile and contact content live in typed data, read only through the content module's interface; the contact type has no phone field
- [ ] LinkedIn opens https://www.linkedin.com/in/behradrahmani/ in a new tab; email is `mailto:behrad.ra79@gmail.com`
- [ ] Semantic landmarks (header, main, footer) and a single h1
- [ ] Vitest: contact data has a valid email and LinkedIn URL, and no CV link when none is configured
- [ ] Playwright: mailto and LinkedIn links are correct; no horizontal scroll at 375, 768 and 1280 px
- [ ] CI runs lint, typecheck, Vitest, Playwright and the production build on every push, and passes
- [ ] README stub with setup, dev, test and build commands
