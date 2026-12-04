# 02: First Case Study end to end (TV Store)

**What to build:** A recruiter sees a "Selected work" section on the home page with one Case Study card, clicks it, and reads the full TV Store Case Study on its own page, told through the Arc (Problem → Contribution → Methods & Tools → Outcome). Introduces the Case Study type in the content module: the four Arc parts are required, Contribution is its own field, and Outcome is a list of statements that must each carry a `qualitative`, `scope` or `estimate` tag. Content comes from the spec's decision Q34: "Cross-platform journey mapping for an OTT storefront", Outcome qualitative only, no release status or commercial impact. Unknown slugs render a styled not-found page linking home.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Case Study type enforces all four Arc parts and a tag on every Outcome statement (untagged claims don't compile)
- [ ] Content module exposes "list Case Studies in order" and "get Case Study by slug"
- [ ] Home page "Selected work" section shows the TV Store card with title, summary and link
- [ ] The Case Study page is statically generated, shows the four Arc sections with correct heading hierarchy, and has its own page title and description
- [ ] Copy uses glossary terms (TV Store, Viewer, Operator) and names no clients
- [ ] Unknown slugs show the styled not-found page with a link home
- [ ] Vitest: slugs unique and URL-safe; every Arc part non-empty; every Outcome statement tagged; SEO title and description present
- [ ] Playwright: card navigates to the Case Study page; page title correct; unknown slug shows not-found
