import sitemap from "@astrojs/sitemap";
import { defineConfig, passthroughImageService } from "astro/config";

export default defineConfig({
  // The public address. This is the only place it is set.
  // With a custom domain, change `site` and set `base` to "/".
  site: "https://pawanannepu.github.io",
  base: "/portfolio/",
  trailingSlash: "always",

  integrations: [sitemap()],

  // Pixel art must reach the browser byte for byte. No resizing, no inlining.
  image: { service: passthroughImageService() },
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
