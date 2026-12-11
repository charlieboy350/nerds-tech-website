import { BLOG_POSTS } from "@/data/blog";
import { SERVICES } from "@/data/content";
import { LLMS_INTRO, LLMS_PRODUCTS } from "@/data/llms";
import { SITE } from "@/site";

/** /llms-full.txt: the full text of the services and every blog post, for AI assistants. */
export function GET() {
  const services = SERVICES.map(
    (s) => `### ${s.title}\n\nURL: ${SITE.url}/services/${s.slug}\n\n${s.long}\n\nDeliverables:\n${s.deliverables.map((d) => `- ${d}`).join("\n")}`,
  ).join("\n\n");

  const posts = BLOG_POSTS.map((p) => {
    const sections = p.sections
      .map((s) => [`### ${s.heading}`, ...s.paragraphs, ...(s.list ? [s.list.map((l) => `- ${l}`).join("\n")] : [])].join("\n\n"))
      .join("\n\n");
    const faqs = p.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");
    return [
      `## ${p.title}`,
      `URL: ${SITE.url}/blog/${p.slug}\nPublished: ${p.date}${p.updated ? `\nUpdated: ${p.updated}` : ""}\nCategory: ${p.category}`,
      p.excerpt,
      sections,
      `### Frequently asked questions\n\n${faqs}`,
      `### ${p.closingHeading}\n\n${p.closingParagraphs.join("\n\n")}`,
    ].join("\n\n");
  }).join("\n\n---\n\n");

  const body = [LLMS_INTRO, LLMS_PRODUCTS, `## Services in full\n\n${services}\n`, `# Blog posts in full\n\n${posts}\n`].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
