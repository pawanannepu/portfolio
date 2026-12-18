import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One file per project. The Work page, the project pages and the resume all read it. */
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      /** The row on the Work page. Row 1 has the address 0x21. */
      row: z.number().int().min(1).max(15),
      summary: z.string(),
      /** Leave this out for a project that is not public. It then has no page and no links. */
      page: z
        .strictObject({
          lead: z.string(),
          languages: z.array(z.string()).min(1),
          /** Rounded down. 1200 shows as "1,200+ tests". */
          tests: z.number().int().positive(),
          /** The last fact, such as "v1.0.3" or "Live now". */
          status: z.string().optional(),
          links: z.strictObject({
            site: z.url().optional(),
            demo: z.url().optional(),
            source: z.url(),
          }),
          shot: z.strictObject({
            file: image(),
            alt: z.string(),
            /** The shape on small phones, cut from the top left so it stays readable. */
            phoneShape: z.string().default("1"),
          }),
          parts: z.array(z.strictObject({ name: z.string(), text: z.string() })).min(1),
        })
        .optional(),
    }),
});

/** The public resume: one file, shown as a page and printed to the PDF. */
const resume = defineCollection({
  loader: glob({ base: "./src/content", pattern: "resume.yaml" }),
  schema: z.strictObject({
    headline: z.string(),
    summary: z.string(),
    experience: z.array(
      z.strictObject({
        role: z.string(),
        company: z.string(),
        dates: z.string(),
        points: z.array(z.string()),
        tools: z.array(z.string()),
      }),
    ),
    projects: z.array(
      z.strictObject({
        project: reference("projects"),
        title: z.string(),
        points: z.array(z.string()),
        tools: z.array(z.string()),
      }),
    ),
    skills: z.array(z.strictObject({ name: z.string(), items: z.array(z.string()) })),
    awards: z.array(z.strictObject({ title: z.string(), detail: z.string() })),
    education: z.array(
      z.strictObject({
        school: z.string(),
        dates: z.string(),
        degree: z.string(),
        detail: z.string(),
      }),
    ),
  }),
});

export const collections = { projects, resume };
