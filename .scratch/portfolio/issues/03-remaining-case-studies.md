# 03: The other three Case Studies

**What to build:** The home page shows all four Case Study cards in the agreed order, and each has its own page:
1. Cross-platform journey mapping for an OTT storefront (from 02)
2. Turning streaming usage and error data into product and engineering decisions: dashboards in Excel and UStatia (described only as "an internal analytics platform") over 180 days, ranking channels/shows/genres by watch time and comparing errors across devices, regions and networks. Outcome: scope (180 days) and qualitative; no business impact figures.
3. An AI-assisted, human-reviewed workflow for product documentation (Operator Guides). Outcome: estimates, ~90 min per guide including 30 min human review vs ~3–4 h manual, rendered with a visible "estimated" label.
4. This portfolio site, with "Live site" and "Source code" links built from the single site-URL and repo settings.

Each Case Study page ends with a "next Case Study" link.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Four cards in the order above; each links to its page
- [ ] Outcome statements tagged `estimate` always render with an "estimated" label
- [ ] Only the portfolio Case Study shows live and source links; the other three show none
- [ ] Contribution sections separate Behrad's work from the team's
- [ ] "Next Case Study" link on every page (the last wraps to the first)
- [ ] Vitest: exactly four Case Studies in the agreed order; AI workflow figures tagged `estimate`; only the portfolio has external links
- [ ] Playwright: all four routes load with their own title and description; the AI workflow page shows the "estimated" label
