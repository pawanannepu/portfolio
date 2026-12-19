# Scope: Pawan Kumar Annepu portfolio

A personal portfolio site that shows who Pawan is, what they have built, and how to reach them. It is for people hiring product engineers, and for anyone curious about the projects.

**Build approach:** Tracer Bullet (get one real page working all the way to a public address, then add to it).
**Workflow:** Alpha (`/check verify` after `/develop`). The project default level of rigor. `/architect` is the recommended first stop for a feature with a real decision, but skippable when you already know the build. Any feature can carry its own tag (e.g. `· Beta`) to do more or less.

**Design source:** `design/multi-page/` holds the pages, styles, copy, and assets. `design/DESIGN.md` holds the rules. The look and the copy are settled, so build to match them.
**If sources disagree:** follow the HTML and CSS. The pictures in `design/multi-page/images/` are older (they say "Product Directory" where the HTML says "Products").

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit: if you already know how to build a feature, use `/develop` and skip `/architect`. You decide when a feature is `done`._

**Where it stands (19 December 2026):** all 16 are built and live at https://pawanannepu.github.io/portfolio/. The `Verify it` boxes are left open on purpose, for a later `/check`.

**Changed after launch:** only Home has the red hero, and the other pages start with a plain heading. Work became Experience and Products, and Blogs became Writing. About has an index of six sections, with new pages for Open source, Research and Books. The ray tracer is no longer listed. The features below describe the first launch, and [0002](../specs/0002-content-model.md) describes the content as it is now.

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | Stack & architecture | Foundation | in-progress |
| 2 | Coding standards & tooling | Foundation | in-progress |
| 3 | Content model | Foundation | in-progress |
| 4 | Design foundation | Foundation | in-progress |
| 5 | pk project page, live | Slice 1 | in-progress |
| 6 | Home page | Slice 2 | in-progress |
| 7 | Work page | Slice 2 | in-progress |
| 8 | Other project pages | Slice 2 | in-progress |
| 9 | About page | Slice 3 | in-progress |
| 10 | Contact page | Slice 3 | in-progress |
| 11 | Blogs and Products pages | Slice 3 | in-progress |
| 12 | Resume | Slice 4 | in-progress |
| 13 | 404 page | Slice 4 | in-progress |
| 14 | Search and link previews | Slice 4 | in-progress |
| 15 | Visitor analytics | Slice 4 | in-progress |
| 16 | Launch readiness | Launch | in-progress |

## Foundations

### 1. Stack & architecture
Decide how the pages are built, where they are hosted, and what their addresses look like, then scaffold the project. The design is already working HTML and CSS, so a very light stack is a real option.
Spec [0001](../specs/0001-stack-and-architecture.md) · code in `astro.config.mjs`, `.github/workflows/deploy.yml`
**Done when:** the decision is recorded in a spec, the project is under git, and the empty site runs locally and builds. Pixel art files reach the browser untouched.
- [x] Decide the stack (spec): `/architect stack & architecture`
- [x] Scaffold from the decision: `/develop scaffold`
- [ ] Verify it: `/check verify stack & architecture`

### 2. Coding standards & tooling
Write down the conventions from the real scaffold, then install the lint and format checks.
code in `AGENTS.md`, `eslint.config.js`, `.prettierrc.json`
**Done when:** root `AGENTS.md` matches the real stack and carries the "easy to break" rules from `design/DESIGN.md`, and the checks run clean.
- [x] Capture conventions and tooling choices: `/audit`
- [x] Install the tooling: `/develop tooling`

### 3. Content model
Decide where project details live. Names, facts, links, and hex addresses show up on both the Work page and the project pages, and the facts change with each release.
Spec [0002](../specs/0002-content-model.md) · code in `src/content.config.ts`, `src/sections.ts`, `src/content/`
**Done when:** you can update a version or test count in one place and every page shows it, and blog posts and products can be added later without a rewrite.
- [x] Design it (spec): `/architect content model`
- [x] Build it: `/develop content model`
  - [x] Schema and project files (AC-1, AC-3, AC-4)
  - [x] Addresses, facts and order (AC-1, AC-2)
  - [x] Room for posts and products (AC-5)
- [ ] Verify it: `/check verify content model`

### 4. Design foundation
Bring over the colors, fonts, pixel unit, and shared page parts: the top bar, the red band with the portrait, and the footer with the live page size.
code in `src/styles/global.css`, `src/layouts/`, `src/components/`
**Done when:** the shared parts match the design at every window size in `design/DESIGN.md`, the portrait and headings stay sharp, the noise lines up with the portrait, the bar marks the current page, and keyboard focus is visible.
- [x] Build it: `/develop design foundation`
- [ ] Verify it: `/check verify design foundation`

## Slice 1: One page, live

### 5. pk project page, live
The first real page, taken from content to a public address. It proves that the stack, the content, the design, and the hosting all work together.
code in `src/pages/products/[project].astro`
**Done when:** anyone can open the pk page at a public address, it matches the design on desktop and phone, and a new change can be published with a repeatable step.
- [x] Build it: `/develop pk project page`
- [ ] Verify it: `/check verify pk project page`

## Slice 2: Home and the work

### 6. Home page
The first impression: name, role, one line, and the large portrait on a single screen.
code in `src/pages/index.astro`
**Done when:** it matches the design at every window size, the name lines up with the hair, and the two halves stack under 1000px wide.
- [x] Build it: `/develop home page`
- [ ] Verify it: `/check verify home page`

### 7. Work page
The list of five projects, with a short description, facts, and links for each.
code in `src/pages/[section].astro`
**Done when:** all five projects show in order, four open their own page, and the ray tracer reads "Not public yet" with no link.
- [x] Build it: `/develop work page`
- [ ] Verify it: `/check verify work page`

### 8. Other project pages
switchyard, agentsOnAir, and sparkweb, built on the template that the pk page proved.
code in `src/pages/products/[project].astro`
**Done when:** all three match the design, their site, demo, and source links work, and the "Next" links go round all four projects.
- [x] Build it: `/develop other project pages`
- [ ] Verify it: `/check verify other project pages`

## Slice 3: The rest of the design

### 9. About page
Who Pawan is, what they write, and what role they want.
code in `src/pages/about.astro`
**Done when:** it matches the design and links to Contact.
- [x] Build it: `/develop about page`
- [ ] Verify it: `/check verify about page`

### 10. Contact page
LinkedIn first, then GitHub, X, and Reddit. There is no email or form in this launch.
code in `src/pages/contact.astro`
**Done when:** it matches the design and all four links open the right profile.
- [x] Build it: `/develop contact page`
- [ ] Verify it: `/check verify contact page`

### 11. Blogs and Products pages
Both launch as "Nothing here yet", as designed, so the top bar is complete from day one.
code in `src/pages/[section].astro`
**Done when:** both pages match the design and every link in the top bar works. The Products heading size is checked, since it still uses the smaller style made for the old, longer title.
- [x] Build it: `/develop blogs and products pages`
- [ ] Verify it: `/check verify blogs and products pages`

## Slice 4: Launch extras

### 12. Resume
Let visitors read the resume in the browser, with a separate option to download it. The design does not cover this, so decide where its link lives and how it displays.
Spec [0003](../specs/0003-resume.md) · code in `src/pages/resume.astro`, `src/content/resume.yaml`, `scripts/finish-build.mjs`
**Done when:** a visitor can read the resume on desktop and phone without downloading it, can download it with one click, and you can replace it by changing one source. You have checked that the public copy has no private details you want to keep off the web.
- [x] Design it (spec): `/architect resume`
- [x] Build it: `/develop resume`
  - [x] Public content without private details (AC-3, AC-4)
  - [x] The page (AC-1)
  - [x] The PDF (AC-2, AC-5)
- [ ] Read the public copy yourself, and confirm you are happy with every detail being on the web
- [ ] Verify it: `/check verify resume`

### 13. 404 page
A page in the same pixel style for broken links. The design does not include one.
Spec [0004](../specs/0004-not-found-page.md) · code in `src/pages/404.astro`
**Done when:** a wrong address shows this page, reports a real "not found" status, and offers a way back to Home.
- [x] Design it (spec): `/architect 404 page`
- [x] Build it: `/develop 404 page`
  - [x] The page and its status (AC-1, AC-2, AC-3)
  - [x] Hidden from search (AC-4)
- [ ] Verify it: `/check verify 404 page`

### 14. Search and link previews
Help search engines find the site, and make shared links show the preview card.
code in `src/layouts/Page.astro`, `astro.config.mjs`
**Done when:** every page has its own title and description, the sitemap lists all public pages, and a shared link shows the card in LinkedIn and Slack. The site address is set in one place, so a later domain change is small.
- [x] Build it: `/develop search and link previews`
- [ ] Paste the link into LinkedIn and Slack once, to see the card there
- [ ] Verify it: `/check verify search and link previews`

### 15. Visitor analytics
See which projects people open. Choose something light that respects privacy, because the footer shows visitors the size of each page.
Spec [0005](../specs/0005-visitor-analytics.md) · code in `src/scripts/count.ts`
**Done when:** you can see visits per page and clicks on project links, the choice on cookies and consent is recorded, and the footer number is still true.
- [x] Design it (spec): `/architect visitor analytics`
- [x] Build it: `/develop visitor analytics`
  - [x] Visits and link clicks, without cookies (AC-1, AC-2, AC-3, AC-5)
  - [x] A footer number that stays true (AC-4)
- [ ] Switch it on: create a free site at goatcounter.com and put its code in `src/site.ts`
- [ ] Verify it: `/check verify visitor analytics`

## Launch

### 16. Launch readiness
One last pass over the whole site before you share it.
**Done when:** every link works, the project facts are current, all pages work by keyboard and meet WCAG AA contrast, and the pages load fast on a phone.
- [x] Build it: `/develop launch readiness`
- [ ] Verify it: `/check verify launch readiness`

## Deferred
Out of scope for this launch, kept so the plan stays honest.
- **Blog publishing**: a post page and a post list · needs a decision
- **Product listings**: real entries on the Products page · needs a decision
- **Custom domain**: move from the free host address to your own
- **Ray tracer**: add it to Products once it is public
- **Email or contact form**: more ways to get in touch · needs a decision

## Legend

**The decision box.** A feature that needs a decision carries one box whose label ends with `(spec)`. Skills find it by that ending. Every other box is work to run, and `/architect` never ticks one.

| State | Set by | The feature shows |
|---|---|---|
| `planned` · needs a decision | `/scope` | one box: `Design it (spec): /architect <feature>` |
| `in-progress` (designed) | `/architect` | the decision box ticked, the spec linked, then `Build it` with 2 to 5 milestones, and `Verify it` |
| `in-progress` (building) | `/develop` | milestones tick one by one, code pointer filled |
| `done` | you, when you decide it is | boxes you ran are ticked, skipped ones are marked skipped. At Alpha, the suggested point is after `/check verify` |

- **Next step** is the first unticked box.
- **needs a decision** means `/architect` first. Otherwise go straight to `/develop` (or `/audit` for coding standards). The tag drops once the spec is captured.
- **Build tasks** live in the spec's `## Build plan`, not here.
- **Status** runs `planned` → `in-progress` → `done`, plus `existing` (built before this workflow) and `dropped` (removed from the plan, kept for history).
- **Workflow tiers** set what runs after `/develop`. **Prototype**: nothing. **Alpha**: `/check verify`. **Beta**: `/check verify`, then `/test`. **GA**: adds `/check review`, then `/document`.
- **Tags** beside a heading override the project default for that feature. No tag means it uses the default.
- **Pointer line** (`Spec <n> · code in <path>`) appears once those exist.
