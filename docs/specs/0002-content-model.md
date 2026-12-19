# 0002. One YAML file per section, with one entry format

**Date**: 2026-12-19
**Status**: In Progress

## Summary

Past work is split into five sections: Experience, Products, Research, Blogs and Books. (Open source was a sixth, and was taken out for now while it was empty.) Each has one small text file with a list of entries, and every entry has the same format. Adding one means copying an entry. Products that deserve more have a second file that fills a page of their own.

## Context

The first version had one file per project, made for a single Work page. The site now presents all kinds of work, so each section needs a list, and four of them start empty. Facts still have to live in one place, because the same names and links show on the Products page, the product pages and the resume.

## Requirements

- **AC-1**: A name, link, version or test count is changed in one file, and every page shows the new value.
- **AC-2**: Hex addresses follow from the order, and are never typed.
- **AC-3**: Every entry on every section page has the same layout.
- **AC-4**: A missing or misspelled field stops the build, with a message that names the file.
- **AC-5**: A section without entries shows its heading, the line that says what it is for, and nothing else.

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

**Chosen option**: Option 1. Sections live in `src/content/sections/`, product pages in `src/content/projects/`, and the schema is in `src/content.config.ts`.

## Rationale

The content is small, has one editor and belongs in git next to the code. The schema catches the mistakes that a person makes when editing by hand.

## Feature design

**A section**: `name`, `row` (its place in the index on About), `about` (its line in the index, and under its own heading) and `entries`.

**An entry**

| Field | Meaning |
|---|---|
| `title`, `text` | Required. For a role, the title is the role |
| `company` | For a role: the `name` of the company, and its `site` if it has one. It follows the title, as a link |
| `dates` | Shown on the right |
| `live`, `source` | Links. Leave out the ones that do not exist |
| `openSource` | Shows the small "open source" tag |
| `page` | The file in `projects/` that fills a page of its own |

**A product page**: `lead`, `languages`, `tests`, `status`, `demo`, `shot` and `parts`.

**Value sourcing**

| Value shown | Source |
|---|---|
| Address of a section | `0x0` and its `row` |
| Address of an entry | The `row` of the section, then the place in the list. The second product is `0x22` |
| Facts line | `languages`, `tests` and `status`, joined in `src/sections.ts` |
| "Next" link | The next product with a page. The last one links to the first |
| Screenshot size | Read from the image file |
| Profile links | `src/profiles.ts` |

**Rules that always hold**: `tests` is rounded down, so the page never claims too much. The resume is `0x06`, after the five sections.

## Build plan

1. Write the schema and the section files, satisfies **AC-1**, **AC-4**
2. Work out addresses, facts and order in `src/sections.ts`, satisfies **AC-1**, **AC-2**
3. Build one page template and one entry list for all sections, satisfies **AC-3**, **AC-5**
4. Build one template for all product pages, satisfies **AC-1**

## Consequences

**Positive**: a new section is one new file. It gets its page and its line in the index by itself.

**Negative / tradeoffs**: test counts are still updated by hand.

**Neutral**: writing posts on the site itself, and not only linking to them, is a separate decision.
