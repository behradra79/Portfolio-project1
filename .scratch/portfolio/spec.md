# Spec: Behrad Rahmani portfolio site

Status: ready-for-agent

## Problem Statement

Behrad Rahmani is an Associate Product Manager in OTT, IPTV and video streaming, looking for Product Owner and Product Manager roles. Recruiters and hiring managers have no single place to see how he works: how he turns product data, user research and customer feedback into requirements and backlog priorities, and how he coordinates delivery across design and engineering. His résumé lists what he did but can't show his thinking, and most of his work is internal to UniqCast, so he can't simply link to it.

He needs a professional, shareable portfolio that tells that story credibly without leaking internal details or overstating his contribution. It also has to meet a course brief: About, Skills, Projects with demo/source links, Contact, responsive design, built with Next.js using real content.

## Solution

A static, dark, space-themed personal site built with Next.js (App Router) and TypeScript, deployed on Vercel.

- The home page answers a recruiter's question in about a minute:
  - a hero with his title and one-sentence pitch
  - four **Case Study** cards
  - five skill groups
  - a short About teaser
  - a contact section where an animated 2D character of Behrad walks in and invites them to get in touch
- Each Case Study has its own page, told through the fixed **Arc** (Problem → Contribution → Methods & Tools → Outcome), with one simple conceptual diagram.
- An About page holds his full introduction and two timelines (work and education).
- All content lives in typed data files, so Behrad can update it without touching layout code.
- The types make it impossible to publish a Case Study with a missing Arc part or an untagged Outcome.

## User Stories

### Recruiter / hiring manager: first impression

1. As a recruiter, I want to see Behrad's name, current title ("Associate Product Manager · OTT & IPTV") and a one-sentence pitch above the fold, so that I know within seconds whether he fits the role I'm hiring for.
2. As a recruiter, I want the pitch to say how he turns streaming usage data, UX research and customer feedback into requirements and backlog priorities, so that I see the Product Owner skill set immediately.
3. As a recruiter, I want a primary "Email me" button in the hero, so that I can contact him without scrolling.
4. As a recruiter, I want LinkedIn and CV links in the header and footer, so that I can check his background from any page.
5. As a recruiter, I want a nav with Work, Skills, About and Contact, with Contact visually highlighted, so that I can jump to what I need.
6. As a recruiter, I want to see where he is based ("Based in Tehran · works with a team in Zagreb"), so that I understand time zones and remote working.

### Recruiter: Case Studies

7. As a recruiter, I want four Case Study cards on the home page, each with a general title, a one-line summary and a link, so that I can pick the most relevant one.
8. As a hiring manager, I want Case Study titles framed as general product challenges, so that I can see transferable skills even though the work is internal to one company.
9. As a hiring manager, I want every Case Study to follow the same Arc (Problem, Contribution, Methods & Tools, Outcome), so that I can compare them quickly.
10. As a hiring manager, I want the Contribution section to separate what Behrad did from what the wider team did, so that I can judge his own work.
11. As a hiring manager, I want each Outcome to say whether it is qualitative, a scope or an estimate, so that I know how much weight to give the claim.
12. As a hiring manager, I want estimated figures to be visibly labelled "estimated", so that I'm not misled into reading them as measured results.
13. As a hiring manager reading the TV Store Case Study, I want to understand that Behrad researched how a TV Store in a white-label OTT app should look and work, mapped existing Viewer journeys across Smart TV, web and mobile, documented platform differences and wrote per-app requirements, so that I see research turned into requirements.
14. As a hiring manager reading the TV Store Case Study, I want a diagram of the Viewer journey (Browse → Package detail → Purchase → Access) in three lanes for TV, web and mobile, with differences marked, so that I can grasp the cross-platform problem at a glance.
15. As a hiring manager reading the analytics Case Study, I want to learn that Behrad built dashboards in Excel and UStatia (an internal analytics platform) over 180 days of usage data, ranking channels, shows and genres by watch time and comparing errors across devices, regions and networks, so that I see his data skills.
16. As a hiring manager reading the analytics Case Study, I want to understand that the dashboards informed feature discussions and helped engineering narrow down likely causes of errors, with no invented business impact, so that I trust the claims.
17. As a hiring manager reading the analytics Case Study, I want a conceptual diagram of two unlabelled-value dashboard frames ("Watch time by channel / show / genre" and "Errors by device / region / network"), so that I see the shape of the work without any fake data.
18. As a hiring manager reading the AI workflow Case Study, I want to see that Behrad built a reusable workflow combining AI-assisted drafting with human review for Operator Guides, so that I see a modern, responsible use of AI.
19. As a hiring manager reading the AI workflow Case Study, I want a timeline comparing manual drafting (~3–4 h, estimated) with AI draft plus 30 min human review (~90 min, estimated), so that the efficiency gain is concrete but honestly labelled.
20. As a hiring manager, I want a fourth Case Study about the portfolio itself, with "Live site" and "Source code" links and a small diagram of how it was built (data files → pages → deploy), so that I see he can ship something end to end.
21. As a hiring manager, I want the three internal Case Studies to show no demo or source buttons, no client names, no screenshots and no private links, so that I trust he respects confidentiality.
22. As a hiring manager, I want a "next Case Study" link at the end of each Case Study page, so that I can keep reading without going back.
23. As a hiring manager, I want each Case Study to have its own URL, title, description and preview image, so that a link sent to me shows a meaningful preview.

### Recruiter: skills and background

24. As a recruiter, I want skills grouped into five areas (Product Management & Delivery, Research & Product Analytics, Communication & Documentation, AI & Workflow Automation, Tools), so that I can scan for keywords from my job description.
25. As a recruiter, I want concise skill labels with no ratings or progress bars, so that the list reads as credible rather than self-scored.
26. As a recruiter, I want the Tools group to show recognisable monochrome logos (where a free logo exists) next to Jira, Confluence, Figma, Canva, Excel, Power BI, Google Workspace, Clarity, SQL, Python, ChatGPT and Claude, so that I spot familiar tools at a glance.
27. As a recruiter, I want a short About teaser on the home page linking to the full About page, so that I can go deeper only if I want.
28. As a recruiter, I want a work timeline (UniqCast Associate Product Manager 2026–present; Associate Researcher 2024–2026; Product Manager Intern 2024; Namava Product Manager Intern 2023–2024; SnappTrip Data Analyst 2021), so that I see his career progression.
29. As a recruiter, I want an education timeline (Tarbiat Modares University, Master's in Data Analysis and System Modeling, 2024–present; Amirkabir University of Technology, BSc Industrial Engineering, 2018–2023), so that I see his academic background.
30. As a recruiter on desktop, I want the two timelines side by side, and on mobile stacked, so that both are easy to read.
31. As a recruiter, I want the About page to describe his learning journey and interests, so that I get a sense of the person.

### Recruiter: contact

32. As a recruiter, I want the contact section to offer email (primary) and LinkedIn, and the CV once available, so that I can reach him the way I prefer.
33. As a recruiter, I want the email link to open my mail client addressed to behrad.ra79@gmail.com, so that contacting him is one click.
34. As a recruiter, I want the LinkedIn link to open his profile in a new tab, so that I don't lose the portfolio.
35. As a recruiter, I want the site to show no phone number, so that Behrad isn't exposed to spam.
36. As a visitor, I want an animated 2D character of Behrad to walk into the contact section once, stop, and say "Hey! Hiring a Product Owner for streaming? Let's talk.", so that the call to action feels personal and memorable.
37. As a visitor, I want the character to play only once per visit and not loop, so that it doesn't become distracting.
38. As a mobile visitor, I want the character to appear smaller, above the stacked contact buttons, with the speech bubble beside it, so that the contact section still works on a narrow screen.

### Visitor: look and feel

39. As a visitor, I want a dark, space-themed design with a starfield, a soft nebula glow and glowing headings, so that the site feels distinctive and memorable.
40. As a desktop visitor, I want stars near my cursor to connect with faint constellation lines and the field to shift slightly in depth as I move, so that the page responds to me.
41. As a touch-device visitor, I want the stars to drift slowly on their own, so that the page still feels alive without a cursor.
42. As a visitor, I want the full space effect only on the hero and contact section, with a calmer starfield behind Case Study and About pages, so that long text stays readable.
43. As a visitor, I want headings in Poppins and body text in Inter, so that the site looks polished and reads comfortably.

### Accessibility and responsiveness

44. As a visitor who has "reduce motion" turned on, I want the stars to be static and the character to already be standing with the speech bubble visible, so that nothing moves unexpectedly.
45. As a keyboard user, I want every link and button reachable in a logical order with a clearly visible focus ring, so that I can use the site without a mouse.
46. As a keyboard user, I want a "Skip to content" link, so that I don't tab through the nav on every page.
47. As a screen-reader user, I want semantic landmarks (header, nav, main, footer) and a logical heading hierarchy, so that I can navigate by structure.
48. As a screen-reader user, I want the decorative starfield and character animation hidden from assistive technology, and each diagram to have a text alternative, so that I get the content without noise.
49. As a low-vision visitor, I want all text to meet WCAG 2.2 AA contrast against the dark background, so that I can read it.
50. As a mobile visitor, I want every page to fit a 375 px screen with no horizontal scrolling, so that the site works on my phone.
51. As a tablet visitor, I want layouts that adapt sensibly at 768 px, so that cards and timelines don't look stretched or cramped.
52. As a mobile visitor, I want a compact navigation that still reaches Work, Skills, About and Contact, so that I can move around on a small screen.

### Discoverability and performance

53. As a recruiter searching Behrad's name, I want the site to have meaningful page titles, descriptions, a sitemap, robots rules and structured data describing him as a person, so that it ranks and previews well.
54. As someone receiving a link on LinkedIn or Slack, I want an Open Graph preview image in the site's space style for the home page and each Case Study, so that the link looks professional.
55. As a visitor on a slow phone, I want the site to load fast (Lighthouse 95+ in every category), so that I don't leave before it renders.
56. As a visitor, I want no cookie banner, so that the first impression is clean.
57. As a visitor who follows a broken link, I want a styled "not found" page that links back home, so that I'm not stranded.

### Behrad: owner and editor

58. As Behrad, I want all profile, skills, timeline and Case Study content in typed data files separate from layout components, so that I can update text without touching design code.
59. As Behrad, I want the build to fail if a Case Study is missing an Arc part, has a duplicate slug or has an untagged Outcome, so that I can't accidentally publish an incomplete or misleading Case Study.
60. As Behrad, I want to add a CV PDF later by dropping in one file and setting one content value, so that the CV link appears without code changes.
61. As Behrad, I want to see which pages visitors view through Vercel Analytics, so that I know whether recruiters read the Case Studies.
62. As Behrad, I want a README with setup commands, build instructions and the location of editable content, so that I (and my course reviewers) can run and update the site.
63. As Behrad, I want CI to run lint, typecheck, content tests, the browser smoke tests and a production build on every push, so that I never deploy a broken site.
64. As Behrad, I want every branch to get a Vercel preview deployment, so that I can review changes before they go live.
65. As Behrad, I want the repo public on GitHub, so that the portfolio Case Study can link to its source code.
66. As a course reviewer, I want the site to visibly cover About, Skills, Projects (with demo/source links where possible), Contact and responsive layouts, so that I can verify the brief is met.

## Implementation Decisions

### Stack and hosting
- Next.js with the App Router, TypeScript in strict mode, fully static output (no database, no contact form, no server-only runtime features).
- Hosted on Vercel's free tier with per-branch preview deployments. The repo is public on GitHub. A custom `.com` domain is set up by Behrad when purchased; the site must not hard-code a production URL anywhere except a single site-config value.
- Vercel Analytics for cookie-free page analytics.
- Fonts: Poppins (headings) and Inter (body) loaded through Next's font optimisation, self-hosted at build time.
- Dark theme only. Colours defined as design tokens; all text pairs meet WCAG 2.2 AA.

### Content module (the main deep module)
- One content module owns all portfolio content and exposes a small read-only interface: list all Case Studies (in display order), get one Case Study by slug, get the profile, get skill groups, get the work timeline, get the education timeline, get contact links. Pages and components only read content through this interface.
- Content is authored as typed TypeScript data, not MDX or a CMS.
- **Case Study** type: slug, general title, card summary, display order, the four Arc parts (Problem, Contribution, Methods & Tools, Outcome), a diagram identifier, SEO title and description, and optional external links (live site, source code). Contribution is its own field so that Behrad's work is always stated separately from the team's.
- **Outcome** is a list of statements, each tagged `qualitative`, `scope` or `estimate`. Estimate statements are always rendered with an "estimated" label; the tag is required by the type, so an untagged claim can't compile.
- Case Study content and order:
  1. **Cross-platform journey mapping for an OTT storefront** (TV Store). Outcome: qualitative only; no release status or commercial impact.
  2. **Turning streaming usage and error data into product and engineering decisions**. Outcome: scope (180 days of usage data) plus qualitative; business impact unquantified.
  3. **An AI-assisted, human-reviewed workflow for product documentation** (Operator Guides). Outcome: estimates (~90 min including 30 min human review vs ~3–4 h manual).
  4. **This portfolio site**. Has live site and source code links; the other three have none.
- Profile: name, title "Associate Product Manager · OTT & IPTV", the one-sentence pitch based on the résumé summary, location line "Based in Tehran · works with a team in Zagreb", About text (introduction, learning journey, interests).
- Skill groups: the résumé's five groups with its labels; the Tools group items carry an optional logo identifier. Logos come from a free icon set where available (findings in the repo's research notes); tools with no free logo render as text-only chips. No ratings.
- Timelines: years only. Work: UniqCast (Associate Product Manager 2026–present; Associate Researcher 2024–2026; Product Manager Intern 2024), Namava (Product Manager Intern 2023–2024), SnappTrip (Data Analyst 2021). Education: Tarbiat Modares University (Master's, Data Analysis and System Modeling, 2024–present), Amirkabir University of Technology (BSc Industrial Engineering, 2018–2023).
- Contact: email behrad.ra79@gmail.com (primary), LinkedIn https://www.linkedin.com/in/behrad-rahmani/, CV (optional; link hidden until a PDF path is set). No phone number field exists in the type.
- Wording uses the glossary: Operator, Viewer, Operator Guide, TV Store, Case Study, Arc and its parts.

### Routes
- Home: Hero → Selected work (4 Case Study cards) → Skills → About teaser → Contact.
- About: full introduction, learning journey and interests, the two timelines.
- Case Study detail: one statically generated page per slug, with the four Arc sections, the diagram, and a next Case Study link. Unknown slugs render the not-found page.
- Not-found page in the site style.
- Generated sitemap, robots rules, per-page metadata, JSON-LD Person data on the home page, and Open Graph images generated at build time for home and each Case Study.

### Reusable components
- Site navigation (desktop bar plus compact mobile menu; Contact highlighted), section heading, Case Study card, Arc section, Outcome statement (with estimate labelling), skill group, timeline, contact links, footer, skip link.

### Visual effects
- **Starfield**: one decorative canvas, hidden from assistive technology. Two intensities: full (hero and contact) and calm (other pages). On fine pointers, stars near the cursor connect with faint constellation lines, with light parallax by depth layer. On touch devices, slow ambient drift only. With reduced motion, a static frame. The animation pauses when off-screen or the tab is hidden, and must not push Lighthouse performance below 95.
- **Nebula glow and glowing headings**: CSS only. The Canva reference image is used only as a mood reference; none of its artwork ships.
- **Contact character**: uses the provided transparent sprite sheet (8 frames in a 4×2 grid; frame 1 standing, frames 2–8 walk cycle). When the contact section enters the viewport, the character walks in once, stops on the standing frame and shows the speech bubble "Hey! Hiring a Product Owner for streaming? Let's talk." It plays once per page visit and never loops. On narrow screens, the character is smaller and placed above the stacked buttons. With reduced motion, the character is standing with the bubble already visible. The character image is decorative; the bubble text is real text.
- **Case Study diagrams**: one code-built (SVG/CSS) conceptual diagram per Case Study, matching the space style, with a text alternative. They contain no numbers, except the AI workflow timeline, which shows only the labelled estimates.

## Testing Decisions

- A good test checks external behaviour only: what the content interface returns, or what a visitor sees and can do in the built site. Tests never reach into component internals or animation state.
- **Seam 1: content module (Vitest).** Tests call only the content module's public interface and assert:
  - there are exactly four Case Studies, in the agreed order
  - slugs are unique and URL-safe
  - every Case Study has non-empty Problem, Contribution, Methods & Tools and Outcome
  - every Outcome statement has a tag, and the AI workflow Case Study's figures are tagged `estimate`
  - only the portfolio Case Study has live or source links
  - every Case Study has an SEO title and description
  - contact data has a valid email and LinkedIn URL
  - the CV link is absent when no PDF is configured
- **Seam 2: built site (Playwright against the production build).** Tests assert:
  - every nav item reaches its section or page
  - all four Case Study routes return successfully, with their own page title and description
  - an unknown slug shows the not-found page
  - the email link is the correct `mailto:` and the LinkedIn link has the correct URL and opens in a new tab
  - no horizontal scroll on any page at 375, 768 and 1280 px widths
  - with reduced motion emulated, the character is visible in its standing state and the speech bubble text is present without waiting for an animation
  - estimate statements on the AI workflow page show the "estimated" label
- No unit tests for the starfield maths or the sprite animation; reduced-motion behaviour and Lighthouse cover what matters.
- There's no prior art in the repo (greenfield). These two suites set the pattern for future tests.
- CI runs on every push: lint, typecheck, Vitest, Playwright (against a production build) and the production build itself.
- Before calling the build done, the implementer also does a manual check of navigation, all Case Study routes, contact links and layouts at mobile, tablet and desktop widths, plus a Lighthouse run, and reports any checks that couldn't be completed.

## Out of Scope

- Light mode or a theme switcher.
- A CMS, MDX, a database, a contact form or any server-side data.
- A phone number or street address anywhere on the site.
- Client or Operator names, internal screenshots, private links, or sample data presented as real.
- Demo or source links for the three internal Case Studies.
- Release status, commercial impact or business impact figures that aren't documented.
- Original planet artwork (possible later addition), and any reuse of the Canva template's graphics.
- A booking/scheduling link.
- Languages other than English.
- Purchasing the domain and creating the GitHub/Vercel accounts and project; Behrad does these himself.
- The CV PDF itself, which Behrad will supply later.
- A blog, writing section or newsletter.

## Further Notes

- Behrad's current title is Associate Product Manager, matching his résumé and LinkedIn; the site targets Product Owner and Product Manager roles without claiming a Product Owner title.
- The TV Store Case Study content comes only from Behrad's own explanation; no outside research is used for its claims.
- Reference assets are in the repo's design references folder: the space mood image (reference only) and the character sprite sheet (shipped).
- The glossary defines the domain language and must be followed in all copy and code names.
- Behrad may later supply a CV PDF; adding it should require only the file and one content value.
