# 04: Skills section

**What to build:** A recruiter scans a Skills section on the home page with the résumé's five groups: Product Management & Delivery, Research & Product Analytics, Communication & Documentation, AI & Workflow Automation, and Tools. Labels are concise, with no ratings or progress bars. In the Tools group only, monochrome logos appear for Jira, Confluence, Figma, Python and Claude (available in simple-icons). Excel, Power BI, Clarity, ChatGPT, Canva, SQL and Google Workspace render as text-only chips (see `docs/research/skill-logos.md` for why). Skill content lives in typed data in the content module.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Five groups rendered with the résumé's labels, read through the content module
- [ ] Logos only in the Tools group, monochrome, decorative to assistive technology (the tool name is the accessible label)
- [ ] Tools without a free logo render as text chips that look intentional beside logo chips
- [ ] Layout adapts cleanly at 375, 768 and 1280 px
- [ ] Vitest: five groups present; every logo identifier used exists in the icon set
