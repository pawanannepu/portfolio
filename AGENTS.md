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
npm run build      # also writes the size of each page into its footer
npm run preview    # serves the finished build
npm run format
```

A push to `main` publishes the site.

## Git

- integration: off

## Where things live

| To change                                                           | Edit                                                            |
| ------------------------------------------------------------------- | --------------------------------------------------------------- |
| An entry on Experience, Products, Research, Blogs or Books          | `src/content/sections/<section>.yaml`. Copy an entry to add one |
| The page of one product: facts and parts                            | `src/content/projects/<product>.yaml`                           |
| The resume, both page and download                                  | Replace `cv/Pawan_Kumar_Annepu_Resume(LTS).pdf`, same name      |
| The profiles on Contact, with their icons                           | `src/profiles.ts`                                               |
| The email on Contact, the job titles on Home, or the analytics code | `src/site.ts`                                                   |
| The public address                                                  | `site` and `base` in `astro.config.mjs`                         |
| Page text                                                           | `src/pages/`                                                    |
| The look                                                            | `src/styles/global.css`                                         |

## Specs

Stored in `docs/specs/`. Format: `docs/specs/NNNN-title.md`. The plan is in `docs/scope/scope.md`.

## Rules

- **The look is settled.** `design/DESIGN.md` has the rules and `design/multi-page/` is the reference. Do not edit `design/`. The site differs from it on purpose: only Home has the red hero, the other pages start with a plain heading (`PageHeading.astro`); the job title on Home and the place to write to on Contact type and erase themselves (`src/components/Typed.astro`); the smoke of the cigarette on Home moves and its tip glows (`smoke.png`); the dot of the i on the glasses bounces; the sentence on Home is ember yellow on black labels; the bar lists every section of past work, has a small avatar that links to Home, and a red line below it; under 768px the list sits behind three dashes on the right of the bar, which open it as a popover (`Bar.astro`); the About page has a resume button; black buttons turn white on hover (black on red is below WCAG AA at 16px); and the footer number comes from the build, since browsers leave out files they already have.
- **Pixel art reaches the browser untouched.** Use a plain `<img src={file.src}>`. No image component, no resizing, no inlining. `avatar.png` says “Hi” on the glasses, which the original in `design/` does not. `avatar-small.png` is every second pixel of that original, so it stays sharp at 32px. The letters do not fit there, so do not make it again from `avatar.png`. `smoke.png` lies over the avatar pixel for pixel; `scripts/draw-smoke.py` draws it. `og.png` is the card for shared links. `scripts/draw-preview.py` draws it, so run that again when the portrait or the words on Home change.
- **`--px` is the unit.** Sizes around the portrait are whole multiples of it. The noise behind the portrait is measured from the same box, so they move together.
- **Home fits any window.** `--px` is worked out from the width and height of the window, always a whole number. Upright windows stack the text and the portrait, wide ones put them side by side. Do not add fixed steps for single devices. On a phone held upright, the shirt runs off the bottom edge when the height is short, so the first screen always shows the whole face.
- **Large monitors enlarge the other pages.** From 2200x1200 they use `zoom` 1.25, and from 3400x1700 `zoom` 2. New sizes should be multiples of 4px, so that they stay whole.
- **Keep clear of the notch.** The page runs under it (`viewport-fit=cover`), so anything at the left or right edge adds `--safe-left` or `--safe-right`.
- **No half pixels.** Keep the `round(down, …)` margin on `.column`. Jersey 10 only uses sizes where one font pixel is a whole number of screen pixels.
- **Headings need font smoothing.** Keep `-webkit-font-smoothing: antialiased` on `h1` and `h2`.
- **Text on red is 24px or larger.** Smaller text goes in a black block.
- **The fonts hold basic Latin, `©` and `’` only.** Jersey 10, used for headings, has no `’`. Anything else needs a new subset.
- **Links inside the site go through `to()`** from `src/site.ts`, which adds the base path.
- **Facts are never typed twice.** Pages read them from the content files.
- **Pawan is a builder of any kind of software.** Apart from the resume, no page mentions college, a degree or being a student, and no line narrows the work to AI agents or developer tools.
- **Empty sections stay empty.** A section without entries shows only its heading and the line that says what it is for. No placeholder text, and no invented facts or links.
- **This repository is public.** Keep the phone number, email, home city and education out of it. There are two exceptions. One is the resume PDF in `cv/`, which Pawan chose to publish unchanged on 19 December 2026. The other is the email, which he wanted on Contact (`email` in `src/site.ts`). Do not copy those details anywhere else. Git ignores every other PDF.
- **The resume page is the PDF.** `src/resume.ts` reads it during the build, so nothing on that page is typed by hand.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
