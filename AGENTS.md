# Portfolio

The personal site of Pawan Kumar Annepu, published at https://pawanannepu.com/

## Stack

- **Language / Runtime**: TypeScript (strictest), Node 24 for the build only
- **Framework**: Astro 7, static output, one plain CSS file
- **Hosting**: GitHub Pages, published by `.github/workflows/deploy.yml`
- **Package manager**: npm

## Build approach

**Tracer Bullet**: get one real page working all the way to a public address, then add to it.

## Commands

```bash
nvm use            # Node 24, from .nvmrc
npm install
npm run dev        # http://localhost:4321/
npm run check      # format, lint and types. The deploy runs it too
npm run build      # also prints the resume PDF, which needs Google Chrome
npm run preview    # serves the finished build
npm run format
```

A push to `main` publishes the site.

## Git

- integration: off

## Where things live

| To change                                                                 | Edit                                                            |
| ------------------------------------------------------------------------- | --------------------------------------------------------------- |
| An entry on Experience, Products, Open source, Research, Writing or Books | `src/content/sections/<section>.yaml`. Copy an entry to add one |
| The page of one product: facts, screenshot, parts                         | `src/content/projects/<product>.yaml`                           |
| The resume, both page and PDF                                             | `src/content/resume.yaml`                                       |
| Profile links, the job titles on Home, or the analytics code              | `src/site.ts`                                                   |
| The public address                                                        | `site` and `base` in `astro.config.mjs`                         |
| Page text                                                                 | `src/pages/`                                                    |
| The look                                                                  | `src/styles/global.css`                                         |

## Specs

Stored in `docs/specs/`. Format: `docs/specs/NNNN-title.md`. The plan is in `docs/scope/scope.md`.

## Rules

- **The look is settled.** `design/DESIGN.md` has the rules and `design/multi-page/` is the reference. Do not edit `design/`. The site differs from it on purpose: only Home has the red hero, the other pages start with a plain heading (`PageHeading.astro`); the job title on Home types and erases itself (`src/scripts/titles.ts`); the smoke of the cigarette on Home moves and its tip glows (`smoke.png`); the bar has a small avatar that links to Home, and a red line below it; the About page has a resume button; black buttons turn white on hover (black on red is below WCAG AA at 16px); and the footer number comes from the build, since browsers leave out files they already have.
- **Pixel art reaches the browser untouched.** Use a plain `<img src={file.src}>`. No image component, no resizing, no inlining. `avatar-small.png` is every second pixel of `avatar.png`, so it stays sharp at 32px. Make it again if the avatar changes. `smoke.png` lies over the avatar pixel for pixel; `scripts/draw-smoke.py` draws it.
- **`--px` is the unit.** Sizes around the portrait are whole multiples of it. The noise behind the portrait is measured from the same box, so they move together.
- **No half pixels.** Keep the `round(down, …)` margin on `.column`. Jersey 10 only uses sizes where one font pixel is a whole number of screen pixels.
- **Headings need font smoothing.** Keep `-webkit-font-smoothing: antialiased` on `h1` and `h2`.
- **Text on red is 24px or larger.** Smaller text goes in a black block.
- **The fonts hold basic Latin, `©` and `’` only.** Jersey 10, used for headings, has no `’`. Anything else needs a new subset.
- **Links inside the site go through `to()`** from `src/site.ts`, which adds the base path.
- **Facts are never typed twice.** Pages read them from the content files.
- **Pawan is a builder of any kind of software.** No page mentions college, a degree or being a student, and no line narrows the work to AI agents or developer tools.
- **Empty sections stay empty.** A section without entries shows only its heading. No placeholder text, and no invented facts or links.
- **This repository is public.** Keep the phone number, email, home city and education out of it. Never commit a private resume.
- **No CSS positioning in the print styles.** It scrambles the text order of the resume PDF.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
