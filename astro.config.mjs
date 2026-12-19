import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";

// The public address. This is the only place it is set.
// With a custom domain, change `site` and set `base` to "/".
const site = "https://pawanannepu.github.io";
const base = "/portfolio/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",

  // Addresses from before Work became Experience and Products, and Blogs became Writing
  redirects: {
    "/work": `${base}products/`,
    "/work/pk": `${base}products/pk/`,
    "/work/switchyard": `${base}products/switchyard/`,
    "/work/agentsonair": `${base}products/agentsonair/`,
    "/work/sparkweb": `${base}products/sparkweb/`,
    "/blogs": `${base}writing/`,
  },

  integrations: [sitemap()],

  // Pixel art must reach the browser byte for byte. No resizing, no inlining.
  image: { service: passthroughImageService() },
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
