# Design spec (Phase 2) — for review, no code yet

## Style
Clean, minimal, text-first. Engineering-portfolio feel: lots of whitespace, one accent colour, no animations beyond a subtle hover/focus. Light theme by default, dark theme follows the visitor's system setting (`prefers-color-scheme`). No JS needed.

## Palette (contrast to be verified with axe in Phase 3/5; targets: body ≥ 7:1, UI/large text ≥ 4.5:1)
| Token | Light | Dark |
|---|---|---|
| bg | #FAFAF7 | #0F1318 |
| surface (cards) | #FFFFFF | #171C23 |
| text | #1A1D21 | #E8EAED |
| muted text | #4A5159 | #A8B0BA |
| accent (links, buttons) | #0B5FA5 | #6CB4F0 |
| border | #D9DCE0 | #2A313A |
| focus ring | 3px accent, 2px offset | same |

## Typography
Self-hosted (no Google Fonts request, so a stricter CSP): **Inter** (variable, body/headings) + system monospace for tech tags. Base 18px, line-height 1.6, max line length ~70ch, fluid heading sizes.

## Home page layout (single page, anchor sections)
```
[Skip to content]
Header (sticky, simple): Name | About  Experience  Projects  Skills  Education  Contact | [Download CV]
---------------------------------------------------------------
HERO
  Muhamad Irfan Ahmad Suhkri
  Embedded AI Engineer  · Selangor, Malaysia
  1–2 sentence summary
  [Email] [LinkedIn] [Download CV]
---------------------------------------------------------------
ABOUT        short paragraph (from career objective)
EXPERIENCE   timeline: role · company · dates · 3-5 bullets · tech tags
PROJECTS     grid of 4 cards -> each links to its own page
               PPE Detection | RAG Chatbot | Edge-CV pipeline | Team projects
SKILLS       grouped lists (Embedded/IoT, CV/ML, Programming, Cloud, Tools, Ops, Languages) + AWS cert (in progress)
EDUCATION    B.Eng, Diploma, NSEP (+ GPAs) ; Leadership (EESS, PSSCM)
CONTACT      email + LinkedIn + "References available on request"
Footer       © year, no trackers
```
Mobile: single column, header collapses to a CSS-only (no JS) menu using `<details>`; cards stack; buttons ≥ 44px tall.

## Project page layout
Title · one-line summary · role/duration/team · tech tags · What I built (bullets from CV) · "Back to projects".
RoboMy edge-CV page: generic description only, no screenshots/data. No images required (text-only keeps it fast and avoids privacy issues); add diagrams later if you want.

## Accessibility (WCAG 2.1 AA)
Semantic landmarks (header/nav/main/footer), one H1 per page, skip link, visible focus, keyboard-only navigation, `lang="en"`, link text meaningful, honour `prefers-reduced-motion`, text resizable to 200%, no colour-only meaning.

## SEO
Per-page title/meta description, canonical, Open Graph/Twitter text card, `sitemap.xml`, `robots.txt`, JSON-LD `Person` (name, job title, LinkedIn only; no phone/address).

## Pages / URLs
`/` · `/projects/ppe-detection/` · `/projects/rag-chatbot/` · `/projects/edge-cv-pipeline/` · `/projects/team-projects/` · `/cv.pdf` (sanitized) · 404
