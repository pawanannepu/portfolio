/** Facts about the whole site. The public address lives in astro.config.mjs. */

export const author = "Pawan Kumar Annepu";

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

export const profiles = [
  { name: "LinkedIn", url: "https://linkedin.com/in/pawanannepu" },
  { name: "GitHub", url: "https://github.com/pawanannepu" },
  { name: "X", url: "https://x.com/pawanannepu" },
  { name: "Reddit", url: "https://www.reddit.com/user/pawanannepu/" },
];

/**
 * The GoatCounter site code, the CODE in https://CODE.goatcounter.com.
 * While it is empty, the site sends nothing. See docs/specs/0005-visitor-analytics.md.
 */
export const goatcounterCode: string = "";

/** The name of the PDF that scripts/finish-build.mjs prints from the resume page. */
export const resumeFile = "Pawan-Kumar-Annepu-Resume.pdf";

/** An address inside this site, such as to("work/pk/"). It adds the base path. */
export const to = (path: string) => import.meta.env.BASE_URL + path;

/** How an address is written on the page: no protocol, no www, no last slash. */
export const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
