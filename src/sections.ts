import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Section = CollectionEntry<"sections">;
export type Entry = Section["data"]["entries"][number];
export type ProductPage = CollectionEntry<"projects">["data"];

/** Every section of past work, in the order of the index on About. */
export async function allSections(): Promise<Section[]> {
  const sections = await getCollection("sections");
  return sections.sort((a, b) => a.data.row - b.data.row);
}

/** The sections are 0x01, 0x02 and so on. */
export const sectionAddress = ({ data }: Section) => `0x0${data.row.toString(16)}`;

/** Section 0x02 holds the entries 0x21, 0x22 and so on. */
export const entryAddress = ({ data }: Section, index: number) =>
  `0x${data.row.toString(16)}${(index + 1).toString(16)}`;

/** The products that have a page of their own, in the order of the Products page. */
export async function products() {
  const section = await getEntry("sections", "products");
  if (!section) throw new Error("src/content/sections/products.yaml is missing.");
  const found = await Promise.all(
    section.data.entries.map(async ({ title, text, live, source, page }, i) => {
      if (!page) return [];
      const file = await getEntry(page);
      if (!file) throw new Error(`"${title}" names the page "${page.id}", which does not exist.`);
      const address = entryAddress(section, i);
      return [{ id: file.id, name: title, summary: text, live, source, address, page: file.data }];
    }),
  );
  return found.flat();
}

/** The facts line, such as "TypeScript. 1,200+ tests. v1.0.3." */
export const facts = ({ languages, tests, status }: ProductPage) =>
  [languages.join(", "), `${tests.toLocaleString("en-US")}+ tests`, status]
    .filter(Boolean)
    .map((fact) => `${fact}.`)
    .join(" ");
