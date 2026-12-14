import type { MetadataRoute } from "next";
import { SITE } from "@/site";
import { PROJECTS, SERVICES } from "@/data/content";
import { BLOG_POSTS } from "@/data/blog";
import { SERVICE_PHOTOS, TEAM_PHOTOS } from "@/data/photos";

/**
 * When the site's pages (other than blog posts) last changed in a way that
 * matters to a reader. Update it when you edit page content, so search
 * engines can trust the dates instead of seeing "today" on every deploy.
 */
const PAGES_UPDATED = "2026-12-08";

/** When the privacy policy and terms last changed; keep in step with those pages. */
const LEGAL_UPDATED = "2026-12-14";

const abs = (path: string) => `${SITE.url}${path}`;
const day = (iso: string) => new Date(`${iso}T12:00:00Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const postDates = BLOG_POSTS.map((p) => p.updated ?? p.date).sort();
  const latestPost = postDates[postDates.length - 1] ?? PAGES_UPDATED;

  const pages: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: day(PAGES_UPDATED), priority: 1, images: [abs("/og-cover.png")] },
    {
      url: abs("/services"),
      lastModified: day(PAGES_UPDATED),
      priority: 0.9,
      images: Object.values(SERVICE_PHOTOS).map((p) => abs(p.src)),
    },
    { url: abs("/work"), lastModified: day(PAGES_UPDATED), priority: 0.8, images: PROJECTS.map((p) => abs(p.image)) },
    { url: abs("/digital-branding"), lastModified: day("2026-12-09"), priority: 0.9, images: [abs("/og/branding.jpg")] },
    { url: abs("/about"), lastModified: day(PAGES_UPDATED), priority: 0.7, images: [abs(TEAM_PHOTOS.laughing.src)] },
    { url: abs("/contact"), lastModified: day(PAGES_UPDATED), priority: 0.7, images: [abs(TEAM_PHOTOS.review.src)] },
    { url: abs("/blog"), lastModified: day(latestPost), priority: 0.8 },
    { url: abs("/privacy"), lastModified: day(LEGAL_UPDATED), priority: 0.3 },
    { url: abs("/terms"), lastModified: day(LEGAL_UPDATED), priority: 0.3 },
  ];

  const services = SERVICES.map((s) => ({
    url: abs(`/services/${s.slug}`),
    lastModified: day(PAGES_UPDATED),
    priority: 0.8,
    images: SERVICE_PHOTOS[s.slug] ? [abs(SERVICE_PHOTOS[s.slug].src)] : undefined,
  }));

  const caseStudies = PROJECTS.map((p) => ({
    url: abs(`/work/${p.slug}`),
    lastModified: day(PAGES_UPDATED),
    priority: 0.7,
    images: [abs(p.image)],
  }));

  const posts = BLOG_POSTS.map((p) => ({
    url: abs(`/blog/${p.slug}`),
    lastModified: day(p.updated ?? p.date),
    priority: 0.7,
    ...(p.image && { images: [abs(p.image.src)] }),
  }));

  return [...pages, ...services, ...caseStudies, ...posts];
}
