# Production-readiness report (ticket 12)

Date: 2026-12-05. Branch `ticket/12-production-readiness`, based on `integration/portfolio` at `6926839`.

All checks ran against a **local production build** (`npm run build && npm start` on `127.0.0.1:3170`). The site is not deployed yet (ticket 11 is a manual step), so anything that needs the live URL is listed under [Not completed](#not-completed).

Tools: Lighthouse `13.7.0` (via `npx`, installed Google Chrome, headless), `@axe-core/playwright` `4.14.1`, Playwright `1.65.2` with `PW_CHROMIUM_CHANNEL=chrome`.

## Lighthouse

Default mobile profile (simulated slow 4G, 4× CPU slowdown) and `--preset=desktop`. Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Device | Before fixes | After fixes |
| --- | --- | --- | --- |
| `/` | Mobile | 87* / 100 / 96 / 100 | **100 / 100 / 100 / 100** |
| `/` | Desktop | 99 / 100 / 96 / 100 | **100 / 100 / 100 / 100** |
| `/about` | Mobile | 100 / 100 / 96 / 100 | **100 / 100 / 100 / 100** |
| `/about` | Desktop | 100 / 100 / 96 / 100 | **100 / 100 / 100 / 100** |
| `/work/tv-store-journey-mapping` | Mobile | 81* / 100 / 96 / 100 | **100 / 100 / 100 / 100** |
| `/work/tv-store-journey-mapping` | Desktop | 100 / 100 / 96 / 100 | **100 / 100 / 100 / 100** |

\* The first mobile run of home and the Case Study showed a Total Blocking Time of 520–800 ms from a single long task attributed to `_lighthouse-eval.js` (Lighthouse's own injected script), not to site code. Five repeat runs on the unchanged build (performance-only and all categories) scored 100 with TBT 10–30 ms, and an immediate full re-run of all six page/device pairs on the unchanged build scored 100 everywhere. This was measurement noise from the first `npx` run on a busy machine, not a site defect, so no performance change was made. The remaining long tasks are Next.js/React hydration (~75 ms unthrottled) and are well within budget. LCP is the H1 text at 0.9 s on mobile; CLS is 0.

**Best Practices 96 → 100:** the only failing audit was `errors-in-console`, a 404 for `/_vercel/insights/script.js`. Vercel Analytics injects that script, but it is only served on Vercel. See fix 1.

Lighthouse 13 also reports an "Agentic browsing" category; it scored 100 on every run.

### Remaining Case Studies (mobile, after the code-review fixes)

Lighthouse `13.7.0`, default mobile profile, installed Chrome headless, against a local production build.

| Page | Device | Performance / Accessibility / Best Practices / SEO |
| --- | --- | --- |
| `/work/streaming-usage-and-error-analytics` | Mobile | **100 / 100 / 100 / 100** |
| `/work/ai-assisted-operator-guides` | Mobile | **100 / 100 / 100 / 100** (first run 73\*) |
| `/work/this-portfolio` | Mobile | **100 / 100 / 100 / 100** |

\* As above: the first run's Total Blocking Time (1,640 ms) came from one long task in `_lighthouse-eval.js`, Lighthouse's own injected script. Three immediate re-runs on the unchanged build scored 100 with TBT 10–30 ms, so no change was made. Agentic browsing scored 100 on every run.

## WCAG 2.2 AA audit

### Automated (axe)

`e2e/accessibility.spec.ts` (new, permanent) runs axe with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa` tags on all seven routes (home, About, the four Case Studies, the 404 page) at 375, 768 and 1280 px, after scrolling the page so in-view effects (the contact character) have run. **Result: 21/21 pass, 0 violations**, both before and after the fixes.

### Manual checks

| Area | Result |
| --- | --- |
| Contrast | No axe contrast violations on any route/width. Body text, muted text, accent links, tags ("Estimated", "Scope") and the primary button (dark text on light accent) checked visually on screenshots; Lighthouse accessibility 100. |
| Focus visibility | Every focusable element shows a 3 px `--color-focus` (amber) outline with 3 px offset. Case Study cards use a stretched link whose ring is drawn on the card (`::after`); confirmed on a screenshot. `main` takes focus from the skip link without a ring around the page. |
| Focus order | Tabbing home: Skip to content → site name → Work, Skills, About, Contact → LinkedIn → Email me → four Case Study cards → More about me → contact links → footer. Case Study: skip link → header → Selected work → Live site / Source code (portfolio only) → Next Case Study → footer. Matches visual order. Mobile menu: opens from the Menu button, Escape closes it and returns focus to the button, Contact link reaches `/#contact`. |
| Landmarks | Every page: one `header` (banner), `nav` "Main", one `main`, one `footer`. Case Studies add `nav` "Next Case Study". The extra `header` elements inside `main`/`article` are not banners. |
| Heading hierarchy | One H1 per page, no skipped levels: home H1 → H2 sections → H3 cards/skill groups; About H1 → H2; Case Study H1 → H2 Problem / Contribution / Methods & Tools / Outcome; 404 H1. |
| Text alternatives | No content images without alternatives. Each Case Study diagram is a `figure` named by its caption and described by a visually hidden text alternative; the drawing is `aria-hidden`. Starfield canvas and contact character image are `aria-hidden` (decorative); the speech bubble is real text. Tool logos are decorative next to their visible names. |
| Reduced motion | With `prefers-reduced-motion: reduce` at 375 px on every route: starfield draws one static frame, the contact character stands with the bubble already visible (also covered by `e2e/contact-character.spec.ts`), no horizontal scroll. |
| Reflow | `scrollWidth - clientWidth = 0` on all 7 routes at 375, 768 and 1280 px (also covered by existing e2e). |

## Manual layout check (375, 768, 1280 px)

Full-page screenshots of all seven routes at three widths, plus reduced-motion at 375 px, the open mobile menu and a focused card, were reviewed by eye.

- **Defect found and fixed:** at 1280 px the four Case Study cards on home wrapped as 3 + 1, leaving one orphan card and a large empty area beside it. See fix 2. 768 px was already 2 × 2; 375 px is a single column.
- Everything else looked correct: hero, Skills (4 columns at 1280, 2 at 768, 1 at 375), Tools pills wrap cleanly, About timelines side by side at 1280 and stacked below, Case Study diagrams fit at 375 (TV Store lanes stack into 2-column grids; AI workflow bars and legend wrap), 404 page links home, footer contact links present everywhere.
- Contact links: header LinkedIn, hero "Email me", contact section Email/LinkedIn and footer Email/LinkedIn all point to `mailto:behrad.ra79@gmail.com` or `https://www.linkedin.com/in/behrad-rahmani/` (new tab, labelled "opens in a new tab"). Asserted by existing e2e.
- Note: in full-page screenshots the fixed starfield canvas only covers the last viewport, so upper sections look starless. This is a screenshot artefact, not a defect; in the browser the canvas is fixed behind the viewport.

## Fixes made

1. **Analytics only on Vercel** (`src/app/layout.tsx`): `<Analytics />` renders only when the build runs on Vercel (`process.env.VERCEL`), so self-hosted or local builds no longer request a script that 404s and logs a console error. Test first: `e2e/seo.spec.ts` › "pages log no console errors when served outside Vercel" (failed with the 404s, passes now).
2. **Selected work grid** (`src/components/SelectedWork.module.css`): one column below 40 rem, exactly two columns above, so four Case Studies always form a 2 × 2 grid.
3. **Permanent axe scan** (`e2e/accessibility.spec.ts`, `@axe-core/playwright` 4.14.1 pinned as a dev dependency).
4. **README completed:** test commands with `PW_CHROMIUM_CHANNEL` / `PW_PORT`, content file map and how to edit it, adding the CV, deployment steps (pending), how to repeat Lighthouse.

## Final checks

`npm run lint`, `npm run typecheck`, `npm test` (56 Vitest tests), `npm run build` and `npm run test:e2e` (143 Playwright tests incl. 21 axe scans) all pass, before and after merging the current `integration/portfolio` tip.

## Not completed

These need the live deployment (ticket 11) or are outside what a local build can show:

- **Lighthouse on the live URL.** Real CDN, TLS/HTTP2 and Vercel headers may change scores slightly; re-run on home, About and one Case Study (mobile and desktop) after deploying.
- **Vercel Analytics.** Not verifiable locally (the component is now omitted outside Vercel). After deploy, enable Analytics in the Vercel project and confirm page views arrive and the script loads without errors.
- **Placeholder URLs.** `siteUrl` (`https://behradrahmani.vercel.app`) and `repoUrl` in `src/config/site.ts` are placeholders. Canonical/OG URLs, sitemap, robots, JSON-LD and the portfolio Case Study's "Live site" / "Source code" links depend on them; update and re-check after deploy.
- **Share previews** on LinkedIn/Slack (Open Graph image fetch by real crawlers) need a public URL.
- **Contact links opened in real clients.** `mailto:` and the LinkedIn URL were checked as hrefs/targets, not by opening a mail client or loading LinkedIn.
- **Real devices and other browsers.** Checks used Chrome (desktop, with emulated widths and reduced motion). No Safari/Firefox, real iOS/Android or real screen-reader (VoiceOver/NVDA) pass was done; semantic structure was verified via the DOM and axe instead.
- **CV link.** Added later: `/behrad-rahmani-cv.pdf` (phone number removed from the public copy); covered by Vitest and a Playwright check that it serves as a PDF.
