# Design handoff

Open `index.html` to see the live design. `images/` has the same design as pictures.

## The one rule

One avatar pixel is the unit, `--px`. The portrait, the name, the column width and the hero spacing are whole multiples of it.

| Window | `--px` | Portrait | Column |
|---|---|---|---|
| 832px and wider, 720px and taller | 8px | 512px | 768px |
| 624 to 831px wide, or shorter than 720px | 6px | 384px | 576px |
| 360 to 623px wide | 5px | 320px | full width, 20px padding |
| Under 360px wide | 4px | 256px | full width, 20px padding |

## Color

| Token | Hex | Use |
|---|---|---|
| `--red` | `#e21e22` | hero, link underlines |
| `--black` | `#080808` | text, 4px and 8px borders, contact area |
| `--white` | `#f5f5f5` | reading surface, text on black |
| `--grey-dark` | `#5d5d5d` | hex addresses and project facts on off-white (6.0:1) |
| `--grey-mid` | `#969696` | quiet text on black (6.8:1) |

Ember: `#ff7828` `#ff3c1e` `#c8461e` `#ffd25a`. It appears once outside the portrait, beside "Now".

Black and off-white on the red are between 3.7:1 and 4.3:1. That passes WCAG AA only for large text, so **text set directly on red must be 24px or bigger**. Smaller text on red goes in a black block, like the two hero links.

## Type

| Font | Use | Size |
|---|---|---|
| Jersey 10 | name | `--px` x 56/3, line height 12 x `--px` |
| Jersey 10 | section headings | 74.67px (4px font pixels), line height 48px |
| M PLUS 1 Code, 500 | title, intro line, project names | 24px |
| M PLUS 1 Code, 500 | everything else | 16px/24px, so each character is 8px wide |
| M PLUS 1 Code, 500 | footer | 12px/16px |

Jersey 10 has 18.667 font pixels to the em. Only use sizes that make one font pixel a whole number of screen pixels, or the letters blur. Both fonts are open source (OFL) and cut down to basic Latin. Accented letters need a new subset.

## Easy to break when you rebuild

- **Image optimizers.** Serve `avatar.png`, `noise.png` and `ember.png` untouched. They are 64x64, 64x64 and 2x2, scaled up with `image-rendering: pixelated`. A framework image component that resizes or converts them will smooth them.
- **The hero background.** `noise.png` is the portrait's own red with the figure removed. It has to line up with the portrait, so it is positioned from the same box.
- **Half pixels.** The column's left margin is rounded down to a whole pixel. Without that, the portrait and name blur at odd window widths.
- **Font smoothing.** Headings need `-webkit-font-smoothing: antialiased`, or macOS thickens every edge.
- **Hex addresses.** The first digit is the section, the second is the row: Work is `0x20`, its first project is `0x21`. The hero is `0x00` and is not labelled. They are hidden from screen readers.
- **The product shot.** `switchyard.webp` is a real screenshot mapped to greys from the avatar. It is the one image that is not pixel art, so it scales normally. Below 480px only its first column shows.
- **Link preview.** `og:image` needs a full URL once you have a domain, or LinkedIn and Slack will not show the card.
- **Page size in the footer.** `script.js` fills in the real number. The number in the HTML is the fallback.

## Keep these facts current

| Fact | Checked 19 December 2026 |
|---|---|
| pk | v1.0.3, 1,242 test cases |
| switchyard | v0.1.0, 689 Rust and 172 TypeScript test cases |
| agentsOnAir | 171 Python and 134 TypeScript test cases |
| sparkweb | 696 test cases |

Test cases were counted in the source, not by running the suites.

## Multi-page version

`multi-page/` is the same design split into ten pages. Its `style.css` is the single-page file plus one block at the end, marked "Multi-page additions".

| Page | Address | File |
|---|---|---|
| Home | `0x00` | `index.html` |
| About | `0x10` | `about.html` |
| Work | `0x20` | `work.html` |
| pk, switchyard, agentsOnAir, sparkweb | `0x21` to `0x24` | one file each |
| Blogs (empty) | `0x30` | `blogs.html` |
| Products (empty) | `0x40` | `directory.html` |
| Contact | `0x50` | `contact.html` |

- Home is one screen: text left, portrait right, centred as one group. The top of the name lines up with the top of the hair. The name and the portrait share one pixel size, `--px`, which steps up in whole pixels with the window. Under 1000px wide the two stack.
- The bar is the same on every page. The current page is the off-white block. Project pages mark Work.
- Inner pages use a 200px red band with the portrait at 3px per pixel (192px), or 2px on phones (128px).
- Project pages share one template: what it does, facts, links, screenshot, how it works, next project.
