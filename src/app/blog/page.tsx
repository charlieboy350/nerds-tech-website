import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { BLOG_POSTS, formatDate } from "@/data/blog";
import { SITE } from "@/site";

export const metadata: Metadata = {
  title: "Blog | SaaS Automation Guides & Playbooks",
  description:
    "Practical guides on converting SaaS systems into automated machines: finance automation, onboarding, AI support, churn prevention, and the full automation roadmap.",
  keywords: [
    "SaaS automation",
    "automate SaaS",
    "SaaS finance automation",
    "automated billing",
    "AI customer support",
    "churn prevention",
  ],
  openGraph: {
    title: "Blog | SaaS Automation Guides & Playbooks",
    description:
      "Practical guides on converting SaaS systems into automated machines: finance, onboarding, AI support, and retention.",
  },
  alternates: { canonical: `${SITE.url}/blog` },
};

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: BLOG_POSTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: `${SITE.url}/blog/${p.slug}`,
      datePublished: p.date,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
  ],
};

export default function BlogPage() {
  const sorted = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;

  return (
    <>
      <JsonLd data={[listSchema, breadcrumbSchema]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        title="Notes on automation, building and growth."
        sub="Practical guides for turning manual work into systems that run themselves, and for choosing the right tools to build on."
      />

      <div className="wrap pb-24 sm:pb-32">
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-16 grid gap-8 rounded-[var(--radius-card)] bg-ink p-8 text-paper sm:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-signal">
                <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
                Latest: {featured.category}
              </p>
              <h2 className="t-h2 mt-5 text-balance group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">
                {featured.title}
              </h2>
            </div>
            <div className="flex flex-col justify-end lg:col-span-4">
              <p className="text-[16px] leading-relaxed text-on-ink">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-on-ink">
                {formatDate(featured.date)}, {featured.readTime} min read
              </p>
            </div>
          </Link>
        )}

        <h2 className="sr-only">All articles</h2>
        <ul className="mt-16 border-t border-line">
          {rest.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8"
              >
                <p className="text-sm text-muted md:col-span-2 md:pt-1.5">{formatDate(post.date)}</p>
                <div className="md:col-span-7">
                  <h3 className="t-h3 group-hover:text-steel-deep">{post.title}</h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
                </div>
                <div className="flex items-start justify-between gap-4 md:col-span-3 md:pt-1.5">
                  <span className="text-sm text-muted">
                    <span className="font-medium text-ink">{post.category}</span>, {post.readTime} min
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
