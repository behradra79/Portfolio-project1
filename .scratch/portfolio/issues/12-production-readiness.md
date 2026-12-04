# 12: Production-readiness check

**What to build:** Confidence that the finished site meets the "production-ready" bar from the spec, and a written report of the result. Run Lighthouse on mobile and desktop for home, About and a Case Study; audit WCAG 2.2 AA (contrast, keyboard focus, landmarks, heading hierarchy, text alternatives, reduced motion); manually check navigation, all four Case Study routes, contact links and layouts at 375, 768 and 1280 px; complete the README (setup, build, test commands, where to edit portfolio content, how to add the CV PDF later). Fix what fails; report anything that couldn't be checked.

**Blocked by:** 06, 07, 08, 09, 10, 11

**Status:** ready-for-agent

- [ ] Lighthouse 95+ in all four categories, mobile and desktop, on home, About and one Case Study
- [ ] WCAG 2.2 AA audit passes, with any fixes applied
- [ ] Manual check done at 375, 768 and 1280 px for every route and contact link
- [ ] README complete, including where portfolio content lives and how to add the CV
- [ ] Lint, typecheck, Vitest, Playwright and production build all pass
- [ ] Written report lists results and any checks that couldn't be completed
