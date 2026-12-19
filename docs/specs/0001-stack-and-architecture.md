# 0001. Build static pages with Astro and host them on GitHub Pages

**Date**: 2026-12-19
**Status**: In Progress

## Summary

The site is built with Astro, a tool that turns templates into plain HTML files. GitHub Pages hosts those files for free, and every push to `main` publishes a new version. The pages stay as light as the original design, while shared parts and project facts live in one place each.

## Context

The design is ten finished HTML files. The top bar, the footer and the page head are copied into each one, and project facts appear on two pages. Keeping that by hand means every change is made ten times, and mistakes slip in.

The design is also strict. Pixel art must reach the browser untouched, and the footer tells visitors how many bytes the page weighs. Any tool that adds its own JavaScript or improves images by itself works against the design.

## Options considered

### Option 1: Astro, built to static files

**Pros**: shared layouts, typed content files, no JavaScript in the browser unless a page asks for it, and Markdown support for later blog posts.
**Cons**: a build step, and a few packages to keep up to date.

### Option 2: The plain HTML files as they are

**Pros**: nothing to install.
**Cons**: ten copies of every shared part. One source for project facts is not possible.

### Option 3: Next.js

**Pros**: well known, and used in sparkweb.
**Cons**: sends a React runtime to every visitor, which is many times the weight of a whole page here.

## Decision

**Chosen option**: Option 1, Astro with static output, hosted on GitHub Pages.

## Rationale

Astro adds structure without adding weight: a page is about 14 KB with the portrait and both fonts. GitHub Pages already hosts the pk and switchyard sites, so there is no new account, and a wrong address gets a real 404 status. A move to another host later only needs the `dist/` folder.

## Proposed stack

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript, strictest settings | Content mistakes stop the build |
| Framework | Astro 7, static output | No browser JavaScript by default |
| Styling | One plain CSS file | The design is already plain CSS |
| Content | YAML files with a schema | See [0002](0002-content-model.md) |
| Runtime | Node 24, only to build | The current long term release |
| Package manager | npm | Comes with Node |
| Hosting | GitHub Pages | Free, already in use |
| Publishing | GitHub Actions | Checks, builds and publishes each push to `main` |

**Addresses**

| Page | Address |
|---|---|
| Home | `/` |
| In the bar: About, Experience, Products, Writing, Contact | `/about/`, `/experience/`, `/products/`, `/writing/`, `/contact/` |
| From the index on About: Open source, Research, Books | `/open-source/`, `/research/`, `/books/` |
| A product | `/products/<product>/` |
| Resume | `/resume/` |

The older addresses `/work/`, `/work/<project>/` and `/blogs/` forward to the new pages. They sit at the top of https://pawanannepu.com, and the first address, `pawanannepu.github.io/portfolio/`, forwards there. `site` and `base` in `astro.config.mjs` are the only place that says so.

## Consequences

**Positive**
- A shared part changes in one file.
- A failed check never reaches visitors, since publishing waits for it.

**Negative / tradeoffs**
- GitHub Pages does not allow custom response headers, and it sets its own short cache time.
- The build needs Google Chrome, to print the resume. See [0003](0003-resume.md).

**Neutral**
- Astro's image tools are switched off on purpose, so no image is ever changed.
