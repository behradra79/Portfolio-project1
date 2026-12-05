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
npm test           # Vitest: content module tests (src/**/*.test.ts)
npm run test:e2e   # Playwright: builds the production site, serves it, runs e2e/
```

If Playwright's Chromium can't be downloaded, use an installed Google Chrome instead:
`PW_CHROMIUM_CHANNEL=chrome npm run test:e2e`.

## Build

```sh
npm run build      # production build
npm start          # serve the production build
```

## Editing content

All portfolio content lives in typed data files under **`src/content/data/`**:

- `profile.ts` — name, title, pitch, location line
- `contact.ts` — email, LinkedIn URL, CV PDF path
- `case-studies/` — one file per Case Study (Problem, Contribution, Methods & Tools, Outcome), listed in `case-studies/index.ts`. Every Outcome statement needs a `qualitative`, `scope` or `estimate` tag; the build fails without one. Read them with `getCaseStudies()` and `getCaseStudy(slug)`; types are in `src/content/case-study-types.ts`.

Pages and components read content only through the content module's interface in `src/content/index.ts` (`getProfile()`, `getContactLinks()`); the types are in `src/content/types.ts`.

**Adding the CV:** put the PDF in `public/` (e.g. `public/behrad-rahmani-cv.pdf`) and set `cvPdfPath: "/behrad-rahmani-cv.pdf"` in `src/content/data/contact.ts`. The CV link then appears in the Contact section and footer.

## SEO, sharing and analytics

- **Site URL:** `siteUrl` in `src/config/site.ts` is the only place the domain lives. Canonical and Open Graph URLs, the sitemap, robots rules and JSON-LD all derive from it (via `absoluteUrl()` / `pageMetadata()` in `src/config/page-metadata.ts`).
- **Sitemap and robots:** `src/app/sitemap.ts` and `src/app/robots.ts`; new Case Studies are listed automatically.
- **Share images:** `opengraph-image.tsx` files (home, About, each Case Study) render the space-style card from `src/components/ShareImage.tsx` at build time, with the default font (no remote fetch).
- **Analytics:** Vercel Analytics (`@vercel/analytics`), cookie-free, so there is no consent banner. It only reports once deployed on Vercel with Analytics enabled in the project.

## Design tokens

Colours, type scale, spacing and radii are CSS custom properties in `src/styles/tokens.css`. Headings use Poppins and body text uses Inter, both self-hosted via `next/font`.

## CI

`.github/workflows/ci.yml` runs lint, typecheck, Vitest, the production build and Playwright (against that build) on every push and pull request.
