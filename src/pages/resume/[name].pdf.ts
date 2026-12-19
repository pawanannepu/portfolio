/** The resume to download: the PDF itself, unchanged. */
import type { APIRoute, GetStaticPaths } from "astro";
import { resumePdf } from "../../resume";
import { resumeFile } from "../../site";

export const getStaticPaths = (() => [
  { params: { name: resumeFile.replace(/\.pdf$/, "") } },
]) satisfies GetStaticPaths;

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await resumePdf()), {
    headers: { "content-type": "application/pdf" },
  });
