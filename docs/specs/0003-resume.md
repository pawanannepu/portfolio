# 0003. The resume page shows the PDF itself

**Date**: 2026-12-19, changed the same day
**Status**: In Progress

## Summary

The Resume page shows Pawan’s own PDF, unchanged, with two buttons at the top right: Download and Share. The build turns the PDF into a picture that stays sharp at any size, with its links and its text on top. Replacing one file changes both the page and the download.

## Context

The first version was a page written in `resume.yaml` and printed to a PDF by Chrome, with private details left out. Pawan wants visitors to see the real resume straight away. Phones show a PDF inside a page badly, or not at all.

## Requirements

- **AC-1**: A visitor sees the resume on desktop and phone without a download or a PDF viewer.
- **AC-2**: One click downloads the PDF, byte for byte.
- **AC-3**: Replacing one file changes both the page and the download.
- **AC-4**: The links work, and the text can be selected, searched and read aloud.
- **AC-5**: Share opens the share menu of the device, or copies the address where there is none.

## Options considered

### Option 1: Turn the PDF into pictures during the build

**Pros**: looks exactly like the PDF on every device, and follows the file.
**Cons**: one more build package. The page is about 150 KB, the heaviest on the site.

### Option 2: Put the PDF in the page with the viewer of the browser

**Pros**: no work.
**Cons**: poor on phones, and every browser adds its own toolbar.

### Option 3: Keep the page written in YAML

**Pros**: the lightest page, and large text on phones.
**Cons**: it is not the resume that Pawan sends out, and it has to be kept in step by hand.

## Decision

**Chosen option**: Option 1.

- **File**: `cv/Pawan_Kumar_Annepu_Resume(LTS).pdf`. `src/resume.ts` reads it with MuPDF, a build package that never reaches the browser.
- **Addresses**: `/resume/` for the page, shown as `0x06`, and `/resume/Pawan-Kumar-Annepu-Resume.pdf` for the download. The bar marks About.
- **Share**: `src/scripts/share.ts`. It shares the address of the page, so people always see the latest version.

**Private details**: the PDF has a phone number, an email, a home city and education. Pawan chose to publish it unchanged on 19 December 2026. Git ignores every other `.pdf` and `.docx`, so no other file can be committed by mistake. Once something is public, copies can outlive it.

## Consequences

**Positive**: the page can never differ from the PDF, and the build no longer needs Google Chrome.

**Negative / tradeoffs**: on a phone the letters are small, as in any PDF, and visitors zoom in to read them.
