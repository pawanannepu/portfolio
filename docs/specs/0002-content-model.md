# 0002. One YAML file per project

**Date**: 2026-12-19
**Status**: In Progress

## Summary

Each project has one small text file that holds its name, facts, links and description. The Work page, the project pages and the resume all read that file. Change a version or a test count once, and every page shows it.

## Context

Project facts change with each release, and the same facts show in several places. If they are typed into each page, they will disagree sooner or later. Blog posts and products come later, and they should not force a rewrite.

## Requirements

- **AC-1**: A version or test count is changed in one file, and every page shows the new value.
- **AC-2**: Hex addresses and the order of projects follow from one number.
- **AC-3**: A project that is not public shows "Not public yet", with no page and no link.
- **AC-4**: A missing or misspelled field stops the build, with a message that names the file.
- **AC-5**: Blog posts and products can be added later without changing this model.

## Options considered

### Option 1: Astro content collections with YAML files

**Pros**: built in, checked by a schema, easy to edit by hand. Comments can record where a number came from.
**Cons**: YAML needs quotes around text that contains a colon.

### Option 2: One TypeScript file with all projects

**Pros**: no new format.
**Cons**: grows long, and is less friendly to edit.

### Option 3: A hosted content system

**Pros**: an editing screen.
**Cons**: another account and another thing that can fail, for five projects.

## Decision

**Chosen option**: Option 1. Files live in `src/content/projects/`, and the schema is in `src/content.config.ts`.

## Rationale

The content is small, has one editor and belongs in git next to the code. The schema catches the mistakes that a person makes when editing by hand.

## Feature design

**Data model**

| Field | Meaning |
|---|---|
| file name | The address: `pk.yaml` becomes `/work/pk/` |
| `name`, `summary` | Shown on the Work page. The summary is also the search description |
| `row` | The place on the Work page, counting from 1 |
| `page` | Everything for the project page. Leave it out when the project is not public |
| `page.languages`, `page.tests`, `page.status` | Joined into the facts line |
| `page.links` | `source` is required, `site` and `demo` are optional |
| `page.shot` | The screenshot, its description, and its shape on small phones |
| `page.parts` | The "How it works" list |

**Value sourcing**

| Value shown | Source |
|---|---|
| Hex address | `0x20` plus `row` |
| Facts line | `languages`, `tests` and `status`, joined in `src/projects.ts` |
| "Next" link | The next public project by `row`. The last one links to the first |
| Screenshot size | Read from the image file |
| Profile links | `profiles` in `src/site.ts` |

**Rules that always hold**: rows count 1, 2, 3 with no gaps. `tests` is rounded down, so the page never claims too much.

## Build plan

1. Write the schema and the five project files, satisfies **AC-1**, **AC-3**, **AC-4**
2. Work out addresses, facts and order in `src/projects.ts`, satisfies **AC-1**, **AC-2**
3. Build the Work page and one template for all project pages, satisfies **AC-2**, **AC-3**
4. Leave Blogs and Products as pages of their own, so that each can get a collection later, satisfies **AC-5**

## Consequences

**Positive**: adding the ray tracer page later means adding a `page` block to `ray-tracer.yaml`.

**Negative / tradeoffs**: test counts are still updated by hand.

**Neutral**: blog posts will fit as a second collection of Markdown files. That is a separate decision.
