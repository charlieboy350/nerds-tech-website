import { BLOG_POSTS } from "@/data/blog";
import { LLMS_INTRO, LLMS_PRODUCTS } from "@/data/llms";
import { SITE } from "@/site";

/** /llms.txt: a short, machine readable map of the site for AI assistants. */
export function GET() {
  const posts = [...BLOG_POSTS]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.excerpt}`)
    .join("\n");

  const body = [
    LLMS_INTRO,
    LLMS_PRODUCTS,
    `## Blog\n\nPractical guides at ${SITE.url}/blog, newest first. The full text of every page is at ${SITE.url}/llms-full.txt.\n\n${posts}\n`,
    `## Contact\n\n- Website: ${SITE.url}\n- Email: ${SITE.email}\n- Phone: ${SITE.phone}\n- Address: 5010 Prides Ct, Murrysville, PA 15668, United States\n- LinkedIn: ${SITE.socials.linkedin}\n`,
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
