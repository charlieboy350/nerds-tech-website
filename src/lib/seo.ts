import type { Metadata } from "next";
import { SITE } from "@/site";

/**
 * Page metadata in one place, so every page gets the same essentials:
 * a title that fits in search results, a description Google will not cut
 * off, a canonical URL, and a share image for Open Graph and X.
 *
 * Next.js replaces (does not merge) a parent's `openGraph` and `twitter`
 * objects, so each page has to carry its own image; this helper makes sure
 * it does.
 */

export const DEFAULT_SHARE_IMAGE = {
  url: "/og-cover.png",
  width: 1200,
  height: 630,
  alt: `${SITE.name}: twelve disciplines, wired into one team`,
};

/** Tells crawlers and feed readers where the blog's RSS feed lives. */
export const FEED_ALTERNATE = {
  "application/rss+xml": [{ url: `${SITE.url}/feed.xml`, title: `${SITE.name} Blog` }],
};

const SUFFIX = ` | ${SITE.name}`;
/** Roughly what Google shows before truncating a title (about 600px). */
const TITLE_MAX = 62;
/** Roughly what Google shows before truncating a description. */
const DESCRIPTION_MAX = 155;

/** Uses the "| NerdsTech" suffix only when the whole title still fits. */
export function searchTitle(title: string): Metadata["title"] {
  return (title + SUFFIX).length <= TITLE_MAX ? title : { absolute: title };
}

/**
 * Shortens text to whole sentences that fit; if even the first sentence is
 * too long, cuts at a word and adds an ellipsis.
 */
export function metaDescription(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–-]+$/, "") + "…";
}

export interface ShareImage {
  url: string;
  width?: number;
  height?: number;
  alt: string;
}

export function pageMetadata({
  title,
  shareTitle,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
}: {
  /** Title for the browser tab and search results. */
  title: string;
  /** Title for share cards; defaults to `title`. */
  shareTitle?: string;
  description: string;
  /** Path from the site root, such as "/services/seo". "" for home. */
  path: string;
  image?: ShareImage;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE.url}${path}`;
  const desc = metaDescription(description);
  const ogTitle = shareTitle ?? title;
  return {
    title: searchTitle(title),
    description: desc,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url, types: FEED_ALTERNATE },
    openGraph: {
      type,
      url,
      siteName: SITE.name,
      locale: "en_US",
      title: ogTitle,
      description: desc,
      images: [image],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime, authors: [SITE.name] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: desc,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
