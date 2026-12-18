# Scope: Pawan Kumar Annepu portfolio

A personal portfolio site that shows who Pawan is, what they have built, and how to reach them. It is for people hiring product engineers, and for anyone curious about the projects.

**Build approach:** Tracer Bullet (get one real page working all the way to a public address, then add to it).
**Workflow:** Alpha (`/check verify` after `/develop`). The project default level of rigor. `/architect` is the recommended first stop for a feature with a real decision, but skippable when you already know the build. Any feature can carry its own tag (e.g. `· Beta`) to do more or less.

**Design source:** `design/multi-page/` holds the pages, styles, copy, and assets. `design/DESIGN.md` holds the rules. The look and the copy are settled, so build to match them.
**If sources disagree:** follow the HTML and CSS. The pictures in `design/multi-page/images/` are older (they say "Product Directory" where the HTML says "Products").

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit: if you already know how to build a feature, use `/develop` and skip `/architect`. You decide when a feature is `done`._

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | Stack & architecture | Foundation | planned |
| 2 | Coding standards & tooling | Foundation | planned |
| 3 | Content model | Foundation | planned |
| 4 | Design foundation | Foundation | planned |
| 5 | pk project page, live | Slice 1 | planned |
| 6 | Home page | Slice 2 | planned |
| 7 | Work page | Slice 2 | planned |
| 8 | Other project pages | Slice 2 | planned |
| 9 | About page | Slice 3 | planned |
| 10 | Contact page | Slice 3 | planned |
| 11 | Blogs and Products pages | Slice 3 | planned |
| 12 | Resume | Slice 4 | planned |
| 13 | 404 page | Slice 4 | planned |
| 14 | Search and link previews | Slice 4 | planned |
| 15 | Visitor analytics | Slice 4 | planned |
| 16 | Launch readiness | Launch | planned |

## Foundations

### 1. Stack & architecture · needs a decision
Decide how the pages are built, where they are hosted, and what their addresses look like, then scaffold the project. The design is already working HTML and CSS, so a very light stack is a real option.
**Done when:** the decision is recorded in a spec, the project is under git, and the empty site runs locally and builds. Pixel art files reach the browser untouched.
- [ ] Decide the stack (spec): `/architect stack & architecture`

### 2. Coding standards & tooling
Write down the conventions from the real scaffold, then install the lint and format checks.
**Done when:** root `AGENTS.md` matches the real stack and carries the "easy to break" rules from `design/DESIGN.md`, and the checks run clean.
- [ ] Capture conventions and tooling choices: `/audit`
- [ ] Install the tooling: `/develop tooling`

### 3. Content model · needs a decision
Decide where project details live. Names, facts, links, and hex addresses show up on both the Work page and the project pages, and the facts change with each release.
**Done when:** you can update a version or test count in one place and every page shows it, and blog posts and products can be added later without a rewrite.
- [ ] Design it (spec): `/architect content model`

### 4. Design foundation
Bring over the colors, fonts, pixel unit, and shared page parts: the top bar, the red band with the portrait, and the footer with the live page size.
**Done when:** the shared parts match the design at every window size in `design/DESIGN.md`, the portrait and headings stay sharp, the noise lines up with the portrait, the bar marks the current page, and keyboard focus is visible.
- [ ] Build it: `/develop design foundation`

## Slice 1: One page, live

### 5. pk project page, live
The first real page, taken from content to a public address. It proves that the stack, the content, the design, and the hosting all work together.
**Done when:** anyone can open the pk page at a public address, it matches the design on desktop and phone, and a new change can be published with a repeatable step.
- [ ] Build it: `/develop pk project page`

## Slice 2: Home and the work

### 6. Home page
The first impression: name, role, one line, and the large portrait on a single screen.
**Done when:** it matches the design at every window size, the name lines up with the hair, and the two halves stack under 1000px wide.
- [ ] Build it: `/develop home page`

### 7. Work page
The list of five projects, with a short description, facts, and links for each.
**Done when:** all five projects show in order, four open their own page, and the ray tracer reads "Not public yet" with no link.
- [ ] Build it: `/develop work page`

### 8. Other project pages
switchyard, agentsOnAir, and sparkweb, built on the template that the pk page proved.
**Done when:** all three match the design, their site, demo, and source links work, and the "Next" links go round all four projects.
- [ ] Build it: `/develop other project pages`

## Slice 3: The rest of the design

### 9. About page
Who Pawan is, what they write, and what role they want.
**Done when:** it matches the design and links to Contact.
- [ ] Build it: `/develop about page`

### 10. Contact page
LinkedIn first, then GitHub, X, and Reddit. There is no email or form in this launch.
**Done when:** it matches the design and all four links open the right profile.
- [ ] Build it: `/develop contact page`

### 11. Blogs and Products pages
Both launch as "Nothing here yet", as designed, so the top bar is complete from day one.
**Done when:** both pages match the design and every link in the top bar works. The Products heading size is checked, since it still uses the smaller style made for the old, longer title.
- [ ] Build it: `/develop blogs and products pages`

## Slice 4: Launch extras

### 12. Resume · needs a decision
Let visitors read the resume in the browser, with a separate option to download it. The design does not cover this, so decide where its link lives and how it displays.
**Done when:** a visitor can read the resume on desktop and phone without downloading it, can download it with one click, and you can replace it by changing one source. You have checked that the public copy has no private details you want to keep off the web.
- [ ] Design it (spec): `/architect resume`

### 13. 404 page · needs a decision
A page in the same pixel style for broken links. The design does not include one.
**Done when:** a wrong address shows this page, reports a real "not found" status, and offers a way back to Home.
- [ ] Design it (spec): `/architect 404 page`

### 14. Search and link previews
Help search engines find the site, and make shared links show the preview card.
**Done when:** every page has its own title and description, the sitemap lists all public pages, and a shared link shows the card in LinkedIn and Slack. The site address is set in one place, so a later domain change is small.
- [ ] Build it: `/develop search and link previews`

### 15. Visitor analytics · needs a decision
See which projects people open. Choose something light that respects privacy, because the footer shows visitors the size of each page.
**Done when:** you can see visits per page and clicks on project links, the choice on cookies and consent is recorded, and the footer number is still true.
- [ ] Design it (spec): `/architect visitor analytics`

## Launch

### 16. Launch readiness
One last pass over the whole site before you share it.
**Done when:** every link works, the project facts are current, all pages work by keyboard and meet WCAG AA contrast, and the pages load fast on a phone.
- [ ] Build it: `/develop launch readiness`

## Deferred
Out of scope for this launch, kept so the plan stays honest.
- **Blog publishing**: a post page and a post list · needs a decision
- **Product listings**: real entries on the Products page · needs a decision
- **Custom domain**: move from the free host address to your own
- **Ray tracer page**: add `0x25` once the project is public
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
