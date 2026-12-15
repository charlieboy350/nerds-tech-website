/**
 * Central site configuration.
 * Change these values once and they propagate across metadata, JSON-LD,
 * sitemap, footer, and contact sections.
 */
export const SITE = {
  name: "NerdsTech",
  tagline: "AI · Design · Development, under one roof",
  url: "https://www.nerdstech.co",
  description:
    "NerdsTech is a full stack digital studio for complete business automation, AI, high converting websites, branding and mobile apps. One team, zero handoffs.",
  email: "support@nerdstech.co",
  phone: "+1 559-315-3648",
  address: "5010 Prides Ct, Murrysville, PA 15668",
  socials: {
    x: "https://x.com/nerdstech",
    instagram: "https://instagram.com/nerdstech",
    linkedin: "https://www.linkedin.com/company/nerdstechllc",
    dribbble: "https://dribbble.com/supporte494",
  },
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
