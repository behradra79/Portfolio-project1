# 06: Site navigation

**What to build:** From any page, a visitor can reach Work, Skills, About and Contact. On desktop it's a nav bar with Contact visually highlighted; on mobile it's a compact, accessible menu. A "Skip to content" link is the first focusable element on every page. Section links work from other pages (e.g. Skills from a Case Study page goes to the home page's Skills section).

**Blocked by:** 02, 04, 05

**Status:** ready-for-agent

- [ ] Desktop nav bar with Work, Skills, About and a highlighted Contact
- [ ] Mobile menu is keyboard operable, announces its open/closed state, and closes on navigation and Escape
- [ ] Skip link appears on focus and moves focus to main content
- [ ] Visible focus ring on every interactive element
- [ ] Playwright: every nav item reaches its target from the home page and from a Case Study page, at desktop and mobile widths
