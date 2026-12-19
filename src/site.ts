/** Facts about the whole site. The public address lives in astro.config.mjs. */

export const author = "Pawan Kumar Annepu";

/** Shown on Contact, and nowhere else. The resume has its own copy. */
export const email = "pawan.k.annepu@gmail.com";

/** Home types these one after the other. The first one is there when the page opens. */
export const jobTitles = [
  "Product Engineer",
  "Generalist",
  "Full Stack Developer",
  "AI Engineer",
  "Custom Software Developer",
  "Application Developer",
  "Product Developer",
] as const;

/**
 * The GoatCounter site code, the CODE in https://CODE.goatcounter.com.
 * While it is empty, the site sends nothing. See docs/specs/0005-visitor-analytics.md.
 */
export const goatcounterCode: string = "";

/** The name of the resume when it is downloaded. src/resume.ts says which file it is. */
export const resumeFile = "Pawan-Kumar-Annepu-Resume.pdf";

/** An address inside this site, such as to("work/pk/"). It adds the base path. */
export const to = (path: string) => import.meta.env.BASE_URL + path;

/** How an address is written on the page: no protocol, no www, no last slash. */
export const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
