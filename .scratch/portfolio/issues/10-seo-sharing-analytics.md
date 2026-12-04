# 10: SEO, sharing previews and analytics

**What to build:** Links to the site look professional when shared, and the site is findable by name. Every page has meaningful metadata; the site has a sitemap and robots rules; the home page carries JSON-LD describing Behrad as a person (name, title, LinkedIn; no phone or address). Open Graph preview images in the space style are generated for the home page and each Case Study. A single site-URL setting drives all absolute URLs, so the domain can change later without code edits. Vercel Analytics is enabled, with no cookie banner.

**Blocked by:** 03, 05

**Status:** ready-for-agent

- [ ] Unique title and description on home, About, each Case Study and not-found
- [ ] Sitemap lists home, About and all four Case Studies; robots rules allow indexing
- [ ] JSON-LD Person data on the home page with no phone or address
- [ ] Open Graph images for home and each Case Study
- [ ] All absolute URLs derive from the single site-URL setting
- [ ] Vercel Analytics enabled; no cookies set and no banner
- [ ] Playwright: each page exposes its title, description and OG image metadata; sitemap responds and lists all routes
