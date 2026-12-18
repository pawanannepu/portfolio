import type { APIRoute } from "astro";
import { to } from "../site";

// Crawlers only read this file at the root of a domain, so it starts to count once the site has its
// own. Until then the sitemap is found through search consoles and the links on the site.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(to("sitemap-index.xml"), site)}\n`);
