/**
 * The resume is the PDF in cv/. The build turns each of its pages into a picture that stays sharp at
 * any size, and reads the text and the links, so the page can show it without a PDF viewer. Phones do
 * not have one inside a page.
 */
import { readFile } from "node:fs/promises";
import * as mupdf from "mupdf";

/** Replace this file to change the resume, on the page and in the download. */
export const resumePdf = () => readFile("cv/Pawan_Kumar_Annepu_Resume(LTS).pdf");

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Line {
  text: string;
  x: number;
  y: number;
  bbox: Box;
  font: { size: number };
}

/** The page as an SVG. Its letters are shapes, so no font is needed. */
function draw(page: mupdf.Page) {
  const buffer = new mupdf.Buffer();
  const writer = new mupdf.DocumentWriter(buffer, "svg", "text=path");
  page.run(writer.beginPage(page.getBounds()), mupdf.Matrix.identity);
  writer.endPage();
  writer.close();
  // Four decimals are plenty, and leaving out the rest and the copy of the text halves the download
  return buffer
    .asString()
    .replace(/ data-text="[^"]*"/g, "")
    .replace(/(\.\d{4})\d+/g, "$1");
}

/** Every line of text and where it is. The icons have no letters, so they are left out. */
function readLines(page: mupdf.Page) {
  const { blocks } = JSON.parse(page.toStructuredText("preserve-whitespace").asJSON()) as {
    blocks: { lines?: Line[] }[];
  };
  return blocks
    .flatMap(({ lines = [] }) => lines)
    .map(({ text, x, y, bbox, font }) => ({
      text: text.replace(/\p{Co}/gu, "").trim(),
      x,
      y,
      width: bbox.w,
      size: font.size,
    }))
    .filter(({ text }) => text);
}

/** Every link and where it is. An icon next to a link is part of that link. */
function readLinks(page: mupdf.Page) {
  const links = page.getLinks().map((link) => {
    const [left, top, right, bottom] = link.getBounds();
    return { url: link.getURI(), x: left, y: top, width: right - left, height: bottom - top };
  });
  return links.filter(
    (a) =>
      !links.some(
        (b) =>
          a !== b &&
          a.url === b.url &&
          a.width < b.width &&
          a.x >= b.x - 1 &&
          a.x + a.width <= b.x + b.width + 1 &&
          a.y >= b.y - 1 &&
          a.y + a.height <= b.y + b.height + 1,
      ),
  );
}

export async function resumePages() {
  const document = mupdf.Document.openDocument(await resumePdf(), "application/pdf");
  return Array.from({ length: document.countPages() }, (_, i) => {
    const page = document.loadPage(i);
    const [left, top, right, bottom] = page.getBounds();
    return {
      name: `page-${i + 1}`,
      width: right - left,
      height: bottom - top,
      svg: draw(page),
      lines: readLines(page),
      links: readLinks(page),
    };
  });
}
