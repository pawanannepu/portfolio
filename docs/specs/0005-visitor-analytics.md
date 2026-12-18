# 0005. Count visits with GoatCounter, without cookies

**Date**: 2026-12-19
**Status**: In Progress

## Summary

The site can count visits per page and clicks on outside links with GoatCounter, a small service that respects privacy. There are no cookies and no outside script. Counting stays off until a GoatCounter site code is added in one line.

## Context

The useful question is which projects people open. The footer shows visitors the size of the page, so a heavy tracking script would make the site look dishonest.

## Requirements

- **AC-1**: Visits per page are visible.
- **AC-2**: Clicks on project, profile and resume links are visible.
- **AC-3**: Nothing is stored on the visitor's device.
- **AC-4**: The number in the footer stays true.
- **AC-5**: Nothing is sent from a local copy of the site, or from a visitor whose browser asks not to be tracked.

## Options considered

### Option 1: GoatCounter, called from the site's own script

**Pros**: free for personal sites, no cookies, and a documented address that accepts counts directly.
**Cons**: needs an account.

### Option 2: Cloudflare Web Analytics

**Pros**: free, no cookies.
**Cons**: loads an outside script, and does not count clicks.

### Option 3: PostHog or Google Analytics

**Pros**: far more detail.
**Cons**: a script many times larger than the whole page, and consent questions.

## Decision

**Chosen option**: Option 1, called with `navigator.sendBeacon` from `src/scripts/count.ts`. The page only loads that file once there is a site code.

**Cookies and consent**: the site stores nothing on the device and sends no name or identifier, so it shows no cookie banner. It respects Global Privacy Control, a browser setting that asks sites not to track.

## Rationale

GoatCounter documents its `/count` address for custom code, so its own script is not needed. That keeps the page free of outside code and the footer number true.

## Feature design

| Sent | Source |
|---|---|
| Page address, title, where the visitor came from, screen size | The browser |
| Name of a clicked link | Its accessible name, such as "pk source" |

**Configuration required**: `goatcounterCode` in `src/site.ts`, the CODE in `https://CODE.goatcounter.com`. It is not a secret.

## Build plan

1. Send a count for each page view, satisfies **AC-1**, **AC-3**, **AC-5**
2. Send an event for each outside link and for the resume download, satisfies **AC-2**
3. Work out the footer number during the build, from every file the page loads, satisfies **AC-4**

## Consequences

**Positive**: switching to another service changes one function.

**Negative / tradeoffs**: visitors who block GoatCounter are not counted, so the numbers are a low estimate.

**Neutral**: the design measured the footer number in the browser. Browsers leave out files they already have, so that number shrank after the first page. The build now works it out from the real files.

## Follow-up

- [ ] Create a free site at goatcounter.com and put its code in `src/site.ts`
