# 0003. The resume is a page, and the PDF is printed from it

**Date**: 2026-12-19
**Status**: In Progress

## Summary

The resume is a normal page on the site, so it reads well on a phone without a download. Each build prints that page to a PDF, and one button downloads it. Both come from one text file, so they can never disagree.

## Context

Hiring people want to read a resume right away, and often want a file for their own system. Phones show a PDF inside a page badly, or not at all. The private resume also has a phone number and other details that should not be on the open web.

## Requirements

- **AC-1**: A visitor can read the resume on desktop and phone without a download.
- **AC-2**: One click downloads a PDF.
- **AC-3**: Changing one file changes both the page and the PDF.
- **AC-4**: The public copy has no phone number, email, home city or education.
- **AC-5**: Software that reads resumes gets the text of the PDF in the right order.

## Options considered

### Option 1: A page from one text file, with the PDF printed from it

**Pros**: one source, readable on any screen, same look as the site.
**Cons**: the build needs Chrome.

### Option 2: Show an uploaded PDF inside a page

**Pros**: reuses the existing file.
**Cons**: poor on phones, hard for screen readers, and easy to publish private details by accident.

### Option 3: Only a link to a PDF

**Pros**: the least work.
**Cons**: forces a download or a different viewer, which the scope rules out.

## Decision

**Chosen option**: Option 1.

- **Content**: `src/content/resume.yaml`. Project names, links, versions and test counts come from the section and project files.
- **Address**: `/resume/`, shown as `0x07`, after the six sections in the index on About. The bar marks About.
- **Link**: a second button on the About page. The bar and Home stay as designed.
- **PDF**: `scripts/finish-build.mjs` prints the page with Chrome. The build fails if Chrome or a font is missing, so a broken PDF is never published.

## Rationale

This is the only option that meets both "read it on a phone" and "change one source". Chrome is already part of the GitHub build machine, so it costs nothing extra there.

## Feature design

**Value sourcing**

| Value shown | Source |
|---|---|
| Headline, experience, skills, awards | `resume.yaml` |
| Project name and links, then facts | `src/content/sections/products.yaml`, then `src/content/projects/` |
| Name and profile links on paper | `src/site.ts` |
| Site address on paper | `astro.config.mjs` |

**What stays private**: git ignores all `.pdf` and `.docx` files, so a private resume cannot be committed by mistake. Once something is public, copies can outlive it, so details are left out first and added only on purpose.

## Build plan

1. Write the public content file without private details, satisfies **AC-3**, **AC-4**
2. Build the page with the existing map and list styles, satisfies **AC-1**
3. Add print styles and the printing step, satisfies **AC-2**, **AC-3**, **AC-5**
4. Add the button on About, satisfies **AC-1**

## Consequences

**Positive**: the PDF can never be older than the page.

**Negative / tradeoffs**: a local build needs Google Chrome, or `CHROME_PATH` set to another copy.

**Neutral**: nothing in the print styles may use CSS positioning, since that changes the reading order of the PDF.
