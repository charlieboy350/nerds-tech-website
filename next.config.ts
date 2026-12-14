import type { NextConfig } from "next";

/**
 * URLs from the previous (PHP) site that Google still knows about, mapped
 * to the page that replaced each one. The old privacy and terms pages have
 * no replacement, so they are left to return "not found".
 */
const LEGACY_PAGES: Record<string, string> = {
  "/index.php": "/",
  "/Home": "/",
  "/contact-us.php": "/contact",
  "/web-development.php": "/services/web-design-development",
  "/ai-automation-content.php": "/services/ai-automation",
  "/ai-automation-content..php": "/services/ai-automation",
  "/branding-services-content.php": "/services/branding",
  "/custom-logo-design-content.php": "/services/logo-design",
  "/content-writing-content.php": "/services/content-writing",
  "/seo-services-content.php": "/services/seo",
  "/social-media-marketing-content.php": "/services/social-media-marketing",
  "/motion-graphics-content.php": "/services/motion-graphics",
  "/mobile-app-development-content.php": "/services/mobile-app-development",
};

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return Object.entries(LEGACY_PAGES).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
