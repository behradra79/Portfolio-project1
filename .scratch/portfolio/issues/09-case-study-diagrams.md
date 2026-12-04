# 09: Case Study diagrams

**What to build:** Each Case Study page gets one simple, code-built conceptual diagram in the space style, with a text alternative:
1. TV Store: the Viewer journey (Browse → Package detail → Purchase → Access) as three lanes for TV, web and mobile, with platform differences marked
2. Analytics: two dashboard frames labelled "Watch time by channel / show / genre" and "Errors by device / region / network", with no numbers
3. AI workflow: a timeline comparing manual drafting (~3–4 h) with AI draft plus 30 min human review (~90 min), both labelled "estimated"
4. Portfolio: how the site is built (data files → pages → deploy)

No screenshots and no fake data. Each Case Study references its diagram through the diagram identifier in its content.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Four diagrams, each rendered on its Case Study page
- [ ] Every diagram has a text alternative conveying the same information
- [ ] Only the AI workflow diagram contains numbers, and they carry the "estimated" label
- [ ] Diagrams stay legible at 375 px (reflow or scale, no horizontal page scroll)
- [ ] Vitest: every Case Study's diagram identifier maps to an existing diagram
