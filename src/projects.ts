import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type PageData = NonNullable<Project["data"]["page"]>;
/** A project with its own page. */
export type PublicProject = Project & { data: { page: PageData } };

export const isPublic = (project: Project): project is PublicProject =>
  project.data.page !== undefined;

/** Every project, in the order of the Work page. */
export async function allProjects(): Promise<Project[]> {
  const projects = (await getCollection("projects")).sort((a, b) => a.data.row - b.data.row);
  projects.forEach(({ data }, i) => {
    if (data.row !== i + 1) {
      throw new Error(`Project rows must count 1, 2, 3 with no gaps. Check "${data.name}".`);
    }
  });
  return projects;
}

/** Work is 0x20, so its rows are 0x21, 0x22 and so on. */
export const address = (project: Project) => `0x${(0x20 + project.data.row).toString(16)}`;

export const path = (project: Project) => `work/${project.id}/`;

/** The facts line, such as "TypeScript. 1,200+ tests. v1.0.3." */
export const facts = ({ languages, tests, status }: PageData) =>
  [languages.join(", "), `${tests.toLocaleString("en-US")}+ tests`, status]
    .filter(Boolean)
    .map((fact) => `${fact}.`)
    .join(" ");
