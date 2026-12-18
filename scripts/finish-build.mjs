// The last build step. It runs on the finished site in dist/ and
//   1. prints the resume page to a PDF, and
//   2. writes the real size of each page into its footer.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import config from "../astro.config.mjs";
import { resumeFile } from "../src/site.ts";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const base = config.base;

/** The file in dist/ that answers an address on the site. */
function fileFor(address) {
  const { pathname } = new URL(address, "http://localhost");
  if (!pathname.startsWith(base)) throw new Error(`${address} is outside ${base}`);
  const path = decodeURIComponent(pathname.slice(base.length));
  return join(dist, path === "" || path.endsWith("/") ? `${path}index.html` : path);
}

// ---- 1. The resume PDF ----

function findChrome() {
  const places = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ];
  const found = places.find((place) => place && existsSync(place));
  if (!found) {
    throw new Error(
      "Chrome prints the resume PDF. Install it, or set CHROME_PATH to its location.",
    );
  }
  return found;
}

const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

/** Chrome needs a real address, since every link on the site starts with the base path. */
async function serveDist() {
  const server = createServer(async (request, response) => {
    try {
      const file = fileFor(request.url);
      const body = await readFile(file);
      response.writeHead(200, { "content-type": types[extname(file)] ?? "text/plain" }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return server;
}

async function printResume() {
  const target = fileFor(`${base}resume/${resumeFile}`);
  const profile = await mkdtemp(join(tmpdir(), "resume-"));
  const server = await serveDist();
  try {
    const url = `http://127.0.0.1:${server.address().port}${base}resume/`;
    const chrome = spawn(
      findChrome(),
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-pdf-header-footer",
        `--user-data-dir=${profile}`,
        `--print-to-pdf=${target}`,
        url,
      ],
      { stdio: "ignore", timeout: 60_000 },
    );
    const code = await new Promise((resolve, reject) => {
      chrome.on("error", reject);
      chrome.on("exit", resolve);
    });
    if (code !== 0) throw new Error(`Chrome could not print the resume (exit code ${code}).`);
  } finally {
    server.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }

  // A missing page or font would still print, so look inside before publishing it
  const pdf = await readFile(target, "latin1");
  for (const font of ["Jersey10", "MPLUS1Code"]) {
    if (!pdf.includes(font)) throw new Error(`The resume PDF is missing the font ${font}.`);
  }
  console.log(`resume   ${pdf.length.toLocaleString("en-US")} bytes`);
}

// ---- 2. The page sizes ----

const gzipped = new Set([".css", ".html", ".js"]);
const sent = (file, body) => (gzipped.has(extname(file)) ? gzipSync(body).length : body.length);
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

/** Everything a page makes the browser download, the page itself not included. */
async function downloads(html, pageUrl) {
  const tags = matches(html, /(<(?:link|script|img)\b[^>]*>)/g).filter(
    (tag) => !tag.startsWith("<link") || /rel="(stylesheet|preload)"/.test(tag),
  );
  const found = tags
    .flatMap((tag) => matches(tag, /\s(?:href|src)="([^"]+)"/g))
    .map((address) => new URL(address, pageUrl).href);
  for (const address of found.filter((each) => each.endsWith(".css"))) {
    const css = await readFile(fileFor(address), "utf8");
    found.push(...matches(css, /url\(["']?([^"')]+)/g).map((each) => new URL(each, address).href));
  }
  return new Set(found);
}

async function writeSizes() {
  const placeholder = '<span id="bytes">0</span>';
  const pages = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith(".html"));
  for (const page of pages) {
    const file = join(dist, page);
    const html = await readFile(file, "utf8");
    if (!html.includes(placeholder)) continue;

    let bytes = 0;
    for (const address of await downloads(html, `http://localhost${base}`)) {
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

await printResume();
await writeSizes();
