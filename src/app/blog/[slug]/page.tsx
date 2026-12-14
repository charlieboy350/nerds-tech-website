import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HoverFaq from "@/components/HoverFaq";
import Trail from "@/components/brand/Trail";
import { BLOG_POSTS, getPost, formatDate, relatedPosts, seoTitle, wordCount } from "@/data/blog";
import { pageMetadata, DEFAULT_SHARE_IMAGE } from "@/lib/seo";
import { SITE } from "@/site";
import ContactButton from "@/components/contact/ContactButton";

// Every part of this page depends on the slug, so there is no shared shell
// to prefetch across links; let navigations to it render per URL.
export const instant = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: seoTitle(post),
    shareTitle: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    keywords: post.keywords,
    ...(post.image && { image: { url: post.image.src, width: 1200, height: 630, alt: post.image.alt } }),
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const idx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const prev = BLOG_POSTS[(idx - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const next = BLOG_POSTS[(idx + 1) % BLOG_POSTS.length];
  const related = relatedPosts(post);
  const url = `${SITE.url}/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `${SITE.url}${post.image?.src ?? DEFAULT_SHARE_IMAGE.url}`,
    inLanguage: "en-US",
    articleSection: post.category,
    wordCount: wordCount(post),
    author: { "@id": `${SITE.url}/#organization` },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": `${SITE.url}/#website` },
    keywords: post.keywords.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema, faqSchema]} />

      <header className="border-b border-line pt-32 pb-14 sm:pt-40 sm:pb-16">
        <div className="wrap">
          <Trail crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-semibold text-steel-deep">{post.category}</p>
            <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-balance">
              {post.title}
            </h1>
            <p className="t-lede mt-6 max-w-2xl text-muted">{post.excerpt}</p>
            <p className="mt-8 text-[15px] text-muted">
              By <span className="font-medium text-ink">{SITE.name}</span>, {formatDate(post.date)}.{" "}
              {post.readTime} min read
            </p>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        {/* Contents */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="In this article" className="sticky top-28">
            <p className="text-sm font-semibold">In this article</p>
            <ol className="rail mt-4 space-y-2.5">
              {post.sections.map((section, i) => (
                <li key={section.heading} className="relative flex items-start gap-3 text-sm leading-snug">
                  <span className="relative z-10 mt-1 ml-[0.4rem] size-2 shrink-0 rounded-full border-[1.5px] border-muted bg-paper" aria-hidden="true" />
                  <a href={`#s-${i}`} className="text-muted hover:text-ink">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 lg:col-span-8 lg:col-start-5">
          <div className="max-w-[44rem]">
            {post.sections.map((section, i) => (
              <section key={section.heading} id={`s-${i}`} className="mb-14 scroll-mt-28">
                <h2 className="text-[1.7rem] font-semibold leading-tight tracking-tight">{section.heading}</h2>
                <div className="prose-nt mt-5">
                  {section.paragraphs.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </div>
                {section.list && section.list.length > 0 && (
                  <ul className="mt-6 space-y-3 border-l-2 border-line pl-6">
                    {section.list.map((item, j) => (
                      <li key={j} className="relative text-[1.05rem] leading-relaxed text-[#2b3858]">
                        <span className="absolute -left-[1.85rem] top-[0.6rem] size-2.5 rounded-full bg-steel" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="mb-16 rounded-[var(--radius-card)] bg-ink p-8 text-paper sm:p-10">
              <h2 className="t-h3">{post.closingHeading}</h2>
              <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-on-ink">
                {post.closingParagraphs.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ContactButton className="btn btn-signal">Talk to us about your project</ContactButton>
                {post.serviceLink && (
                  <Link href={post.serviceLink.href ?? `/services/${post.serviceLink.slug}`} className="btn btn-line-dark">
                    Explore {post.serviceLink.label}
                  </Link>
                )}
              </div>
            </section>

            {post.faqs.length > 0 && (
              <section aria-labelledby="post-faq">
                <h2 id="post-faq" className="text-[1.7rem] font-semibold leading-tight tracking-tight">
                  Frequently asked questions
                </h2>
                <div className="mt-6">
                  <HoverFaq faqs={post.faqs} idPrefix="post-faq" />
                </div>
              </section>
            )}
          </div>
        </article>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line py-16 sm:py-20">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="t-h3">
                Related guides
              </h2>
              <Link href="/blog" className="link text-[15px]">
                All articles
              </Link>
            </div>
            <ul className="mt-8 grid gap-x-10 border-t border-line md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug} className="border-b border-line">
                  <Link href={`/blog/${r.slug}`} className="group block py-6">
                    <p className="text-sm text-muted">
                      <span className="font-medium text-ink">{r.category}</span>, {r.readTime} min read
                    </p>
                    <p className="mt-2 text-lg font-semibold leading-snug group-hover:text-steel-deep">{r.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav aria-label="More articles" className="border-t border-line">
        <div className="wrap grid sm:grid-cols-2">
          <Link href={`/blog/${prev.slug}`} className="group flex items-center gap-4 border-b border-line py-10 sm:border-b-0 sm:border-r sm:pr-8">
            <ArrowLeft className="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted">Previous</span>
              <span className="mt-1 block text-lg font-semibold">{prev.title}</span>
            </span>
          </Link>
          <Link href={`/blog/${next.slug}`} className="group flex items-center justify-end gap-4 py-10 text-right sm:pl-8">
            <span>
              <span className="block text-sm text-muted">Next</span>
              <span className="mt-1 block text-lg font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </>
  );
}
