# Behrad Rahmani — Portfolio

Personal portfolio site built with Next.js (App Router), TypeScript (strict) and a dark-only theme. Every page is prerendered statically.

## Setup

Requires Node 26 (see `.nvmrc`) and npm.

```sh
npm ci
npx playwright install chromium   # browser for the end-to-end tests
```

## Develop

```sh
npm run dev        # http://localhost:3000
```

## Test

```sh
npm run lint       # ESLint
npm run typecheck  # route type generation + tsc
npm test           # Vitest: content and diagram tests (src/**/*.test.ts)
npm run test:e2e   # Playwright: builds the production site, serves it, runs e2e/
```

`npm run test:e2e` always tests a production build: locally it runs `npm run build` first, in CI (`CI=true`) it only runs `next start` against the build made earlier in the job. The e2e suite includes an axe-core WCAG 2.2 AA scan of every route at 375, 768 and 1280 px (`e2e/accessibility.spec.ts`).

Two environment variables help when running Playwright locally:

- `PW_CHROMIUM_CHANNEL=chrome` uses the installed Google Chrome instead of Playwright's own Chromium (useful when the Chromium download fails).
- `PW_PORT=3171` serves the test build on another port when the default `3100` is taken (e.g. several checkouts at once).

```sh
PW_CHROMIUM_CHANNEL=chrome PW_PORT=3171 npm run test:e2e
npx playwright test e2e/home.spec.ts   # one spec file
```

## Build

```sh
npm run build      # production build
npm start          # serve the production build
```

## Editing content

All portfolio content lives in typed TypeScript data files under **`src/content/data/`**. Layout components never hold copy, so text changes never touch design code.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, title, pitch, location line, About text |
| `contact.ts` | Email, LinkedIn URL, CV PDF path, contact-character speech bubble |
| `skills.ts` | Skill groups and the Tools list (with optional logos) |
| `timelines.ts` | Work and education timelines on the About page |
| `case-studies/*.ts` | One file per Case Study; order and registration in `case-studies/index.ts` |

Each Case Study follows the Arc (Problem, Contribution, Methods & Tools, Outcome) plus a slug, card summary, display order, diagram id, SEO title/description and optional links. Every Outcome statement needs a `qualitative`, `scope` or `estimate` tag; the build fails without one, and also on a missing Arc part or a duplicate slug. Types are in `src/content/types.ts` and `src/content/case-study-types.ts`. Case Study diagrams are code-built components in `src/components/diagrams/`.

Pages and components read content only through the content module's interface in `src/content/index.ts` (`getProfile()`, `getContactLinks()`, `getCaseStudies()`, `getCaseStudy(slug)`, `getSkillGroups()`, `getWorkTimeline()`, ...). After editing, run `npm test` and `npm run build`; the sitemap and share images pick up new Case Studies automatically.

### Updating the CV

The CV is `public/behrad-rahmani-cv.pdf`, linked through `cvPdfPath` in `src/content/data/contact.ts`. To update it, replace that file (keep the phone number out of the public copy). Set `cvPdfPath: null` to hide the CV link in the header, the Contact section and the footer.

## SEO, sharing and analytics

- **Site URL:** `siteUrl` in `src/config/site.ts` is the only place the domain lives. Canonical and Open Graph URLs, the sitemap, robots rules and JSON-LD all derive from it (via `absoluteUrl()` / `pageMetadata()` in `src/config/page-metadata.ts`).
- **Sitemap and robots:** `src/app/sitemap.ts` and `src/app/robots.ts`; new Case Studies are listed automatically.
- **Share images:** `opengraph-image.tsx` files (home, About, each Case Study) render the space-style card from `src/components/ShareImage.tsx` at build time, with the default font (no remote fetch).
- **Analytics:** Vercel Analytics (`@vercel/analytics`), cookie-free, so there is no consent banner. The component is only rendered when the build runs on Vercel (`VERCEL` is set); elsewhere its script would 404. It reports once Analytics is enabled in the Vercel project.

## Design tokens

Colours, type scale, spacing and radii are CSS custom properties in `src/styles/tokens.css`. Headings use Poppins and body text uses Inter, both self-hosted via `next/font`.

## CI

`.github/workflows/ci.yml` runs lint, typecheck, Vitest, the production build and Playwright (against that build) on every push and pull request.

## Deployment

> **Status: pending.** The site has not been deployed yet (ticket 11 is a manual step).

The site is fully static and is meant to be hosted on Vercel from the GitHub repository:

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js; build command `npm run build`; no environment variables needed).
2. Replace the placeholder `siteUrl` and `repoUrl` in `src/config/site.ts` with the real Vercel/custom-domain URL and the public repository URL. Canonical URLs, Open Graph URLs, the sitemap, robots rules, JSON-LD and the portfolio Case Study's "Live site" / "Source code" links all derive from them.
3. Enable Web Analytics in the Vercel project.
4. After the first deploy, re-run Lighthouse against the live URL and check the share previews (e.g. LinkedIn Post Inspector). See `docs/production-readiness.md` for the local results and the checks still waiting on deployment.

## Production-readiness report

`docs/production-readiness.md` records the Lighthouse scores, accessibility audit and manual checks. To repeat the Lighthouse run locally against a production build:

```sh
npm run build && npm start -- --port 3170
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  npx lighthouse@13.7.0 http://127.0.0.1:3170/ --chrome-flags="--headless=new" --view
# add --preset=desktop for the desktop profile
```
