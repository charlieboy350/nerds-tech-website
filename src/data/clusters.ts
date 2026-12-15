import { SERVICES, type Service } from "./content";

/**
 * The twelve services grouped into four clusters. The clusters are the
 * branches of the network diagram and the sections of the services index.
 */
export interface Cluster {
  id: "automate" | "build" | "brand" | "grow";
  name: string;
  line: string;
  slugs: string[];
  /** An overview page that ties the cluster together, where one exists. */
  hub?: { label: string; href: string };
}

export const CLUSTERS: Cluster[] = [
  {
    id: "automate",
    name: "Automate",
    line: "Complete business automation that takes repetitive work off your team.",
    slugs: ["ai-automation", "ai-chat-support", "ai-codebase-integration"],
  },
  {
    id: "build",
    name: "Build",
    line: "Websites and apps engineered to perform.",
    slugs: ["web-design-development", "mobile-app-development"],
  },
  {
    id: "brand",
    name: "Brand",
    line: "Identity, words and motion that people remember.",
    slugs: ["logo-design", "branding", "motion-graphics", "content-writing"],
    hub: { label: "Digital branding, end to end", href: "/digital-branding" },
  },
  {
    id: "grow",
    name: "Grow",
    line: "Get found on Google, in AI answers and on social.",
    slugs: ["seo", "aeo-integration", "social-media-marketing"],
  },
];

/** Short names used where space is tight (network labels, chips). */
export const SHORT_NAMES: Record<string, string> = {
  "ai-automation": "Automation",
  "ai-chat-support": "Chat support",
  "ai-codebase-integration": "Codebase AI",
  "web-design-development": "Web",
  "mobile-app-development": "Mobile apps",
  "logo-design": "Logo",
  branding: "Identity",
  "motion-graphics": "Motion",
  "content-writing": "Content",
  seo: "SEO",
  "aeo-integration": "AEO",
  "social-media-marketing": "Social",
};

export function servicesIn(cluster: Cluster): Service[] {
  return cluster.slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));
}

export function clusterOf(slug: string): Cluster | undefined {
  return CLUSTERS.find((c) => c.slugs.includes(slug));
}
