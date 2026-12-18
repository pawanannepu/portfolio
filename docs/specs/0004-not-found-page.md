# 0004. A 404 page in the same style

**Date**: 2026-12-19
**Status**: In Progress

## Summary

A wrong address shows a page that looks like the rest of the site, says what happened, and links to Home. The server also reports a real "not found" status, so search engines do not list it.

## Context

Links get old and people mistype addresses. Without a page of our own, GitHub shows its own error page, which has no way back to the site.

## Requirements

- **AC-1**: Any wrong address under the site shows this page.
- **AC-2**: The response has status 404.
- **AC-3**: The page offers a way back to Home, and the bar works at any depth.
- **AC-4**: Search engines do not list it, and the sitemap leaves it out.

## Options considered

### Option 1: The shared template with the band

**Pros**: nothing new to learn or draw, and the bar gives five more ways out.
**Cons**: none worth noting.

### Option 2: Send visitors to Home

**Pros**: no page to build.
**Cons**: hides the mistake, and reports the wrong status.

## Decision

**Chosen option**: Option 1. The title is "Not found", the address is `0x404`, and one button goes to Home. No entry in the bar is marked.

## Rationale

GitHub Pages serves `404.html` with the right status by itself, so the page needs no server setup.

## Build plan

1. Add `src/pages/404.astro` with the shared band, satisfies **AC-1**, **AC-2**, **AC-3**
2. Mark it as hidden from search engines, satisfies **AC-4**

## Consequences

**Positive**: every link on it starts with the base path, so it works at any depth.

**Neutral**: wrong addresses outside `/portfolio/` belong to GitHub until the site has its own domain.
