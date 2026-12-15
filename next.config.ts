import type { NextConfig } from "next";

/**
 * URLs from the previous (PHP) site that Google still knows about, mapped
 * to the page that replaced each one.
 */
const LEGACY_PAGES: Record<string, string> = {
  "/index.php": "/",
  "/Home": "/",
  "/contact-us.php": "/contact",
  "/privacy-and-policy.php": "/privacy",
  "/terms-and-conditions.php": "/terms",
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
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
