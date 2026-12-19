import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One file per section of past work. The bar, the About index and the section pages read it. */
const sections = defineCollection({
  loader: glob({ base: "./src/content/sections", pattern: "*.yaml" }),
  schema: z.strictObject({
    name: z.string(),
    /** The place in the index on About. Row 1 has the address 0x01, and its entries 0x11, 0x12... */
    row: z.number().int().min(1).max(15),
    /** What the section is for: in the index on About, and under the heading of its own page. */
    about: z.string(),
    /** The same format in every section. Only `title` and `text` are required. */
    entries: z.array(
      z.strictObject({
        title: z.string(),
        text: z.string(),
        /** For a role. It follows the title, and links to the site if there is one. */
        company: z.strictObject({ name: z.string(), site: z.url().optional() }).optional(),
        dates: z.string().optional(),
        live: z.url().optional(),
        source: z.url().optional(),
        openSource: z.boolean().default(false),
        /** A file in src/content/projects/, for a product with a page of its own. */
        page: reference("projects").optional(),
      }),
    ),
  }),
});

/** What the page of one product shows. Its name, summary and links are in sections/products.yaml. */
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.strictObject({
      lead: z.string(),
      languages: z.array(z.string()).min(1),
      /** Rounded down. 1200 shows as "1,200+ tests". */
      tests: z.number().int().positive(),
      /** The last fact, such as "v1.0.3" or "Live now". */
      status: z.string().optional(),
      demo: z.url().optional(),
      shot: z.strictObject({
        file: image(),
        alt: z.string(),
        /** The shape on small phones, cut from the top left so it stays readable. */
        phoneShape: z.string().default("1"),
      }),
      parts: z.array(z.strictObject({ name: z.string(), text: z.string() })).min(1),
    }),
});

export const collections = { sections, projects };
