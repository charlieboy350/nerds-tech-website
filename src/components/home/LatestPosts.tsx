import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { formatDate, latestPosts } from "@/data/blog";

/** The three newest blog posts, so new articles are one click from home. */
export default function LatestPosts() {
  const posts = latestPosts(3);
  return (
    <section aria-label="Latest from the blog" className="pb-24 sm:pb-32">
      <div className="wrap border-t border-line pt-24 sm:pt-32">
        <SectionHeading
          title="Latest from the blog."
          sub="Practical guides on automation, choosing what to build on, and getting found in search and AI answers."
        />
        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="group relative border-t border-line pt-6">
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">{post.category}</span>, {formatDate(post.date)}
              </p>
              <h3 className="t-h3 mt-3">
                <Link
                  href={`/blog/${post.slug}`}
                  className="before:absolute before:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <Link href="/blog" className="btn btn-line">
            All articles <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
