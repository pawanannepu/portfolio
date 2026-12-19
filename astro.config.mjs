import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";

// The public address. This is the only place it is set in the code. The domain itself is connected in
// the Pages settings on GitHub. Without it, `site` is "https://pawanannepu.github.io" and `base` is
// "/portfolio/".
const site = "https://pawanannepu.com";
const base = "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",

  // Addresses from before Work became Experience and Products, and while Blogs was called Writing
  redirects: {
    "/work": `${base}products/`,
    "/work/pk": `${base}products/pk/`,
    "/work/switchyard": `${base}products/switchyard/`,
    "/work/agentsonair": `${base}products/agentsonair/`,
    "/work/sparkweb": `${base}products/sparkweb/`,
    "/writing": `${base}blogs/`,
  },

  integrations: [sitemap()],

  // Pixel art must reach the browser byte for byte. No resizing, no inlining.
  image: { service: passthroughImageService() },
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
