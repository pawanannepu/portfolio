/** The picture of each page of the resume. */
import type { APIRoute, GetStaticPaths } from "astro";
import { resumePages } from "../../resume";

// The file name has to end in .svg here. Without it, `npm run dev` wants a slash after the address.
export const getStaticPaths: GetStaticPaths = async () =>
  (await resumePages()).map(({ name, svg }) => ({ params: { page: name }, props: { svg } }));

export const GET: APIRoute = ({ props: { svg } }) =>
  new Response(svg, { headers: { "content-type": "image/svg+xml" } });
