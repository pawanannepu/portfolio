import type { APIRoute } from "astro";
import { to } from "../site";

// Points crawlers to the sitemap. They read this file at the root of the domain.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(to("sitemap-index.xml"), site)}\n`);
