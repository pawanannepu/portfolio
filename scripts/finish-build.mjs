// The last build step. It runs on the finished site in dist/ and writes the real size of each page
// into its footer.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import config from "../astro.config.mjs";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const base = config.base;

/** The file in dist/ that answers an address on the site. */
function fileFor(address) {
  const { pathname } = new URL(address, "http://localhost");
  if (!pathname.startsWith(base)) throw new Error(`${address} is outside ${base}`);
  const path = decodeURIComponent(pathname.slice(base.length));
  return join(dist, path === "" || path.endsWith("/") ? `${path}index.html` : path);
}

const gzipped = new Set([".css", ".html", ".js", ".svg"]);
const sent = (file, body) => (gzipped.has(extname(file)) ? gzipSync(body).length : body.length);
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

/**
 * Everything a page makes the browser download, the page itself not included. The fonts count
 * through their preload tags. The noise behind the portrait is only on Home, which has no footer.
 */
function downloads(html, pageUrl) {
  const tags = matches(html, /(<(?:link|script|img)\b[^>]*>)/g).filter(
    (tag) => !tag.startsWith("<link") || /rel="(stylesheet|preload|icon)"/.test(tag),
  );
  return new Set(
    tags
      .flatMap((tag) => matches(tag, /\s(?:href|src)="([^"]+)"/g))
      .map((address) => new URL(address, pageUrl).href),
  );
}

async function writeSizes() {
  const placeholder = '<span id="bytes">0</span>';
  const pages = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith(".html"));
  for (const page of pages) {
    const file = join(dist, page);
    const html = await readFile(file, "utf8");
    if (!html.includes(placeholder)) continue;

    let bytes = 0;
    for (const address of downloads(html, `http://localhost${base}`)) {
      const asset = fileFor(address);
      bytes += sent(asset, await readFile(asset));
    }
    const withSize = (size) =>
      html.replace(placeholder, `<span id="bytes">${size.toLocaleString("en-US")}</span>`);
    // Writing the number changes the size of the page by a few bytes, so measure it filled in
    const total = bytes + sent(file, withSize(bytes + sent(file, html)));
    await writeFile(file, withSize(total));
    console.log(`${total.toLocaleString("en-US").padStart(7)}  ${page}`);
  }
}

await writeSizes();
