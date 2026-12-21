import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { ContactModalProvider } from "@/components/contact/ContactModalContext";
import ContactModal from "@/components/contact/ContactModal";
import BackToTop from "@/components/BackToTop";
import ScrollMotion from "@/components/ScrollMotion";
import PageTransition from "@/components/PageTransition";
import { SITE } from "@/site";
import { SERVICES } from "@/data/content";
import { FEED_ALTERNATE } from "@/lib/seo";

// Body text: Modern Era. Titles: GT Ultra Median. Both self-hosted.
const brand = localFont({
  variable: "--font-brand",
  display: "swap",
  src: [
    { path: "../fonts/ModernEra-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ModernEra-Italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/ModernEra-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ModernEra-Bold.woff2", weight: "700", style: "normal" },
  ],
});

const heading = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    { path: "../fonts/GTUltraMedian-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/GTUltraMedian-RegularItalic.woff2", weight: "400", style: "italic" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Business Automation, AI, Web Design & Branding`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "digital agency",
    "AI automation agency",
    "business automation",
    "business automation agency",
    "complete automation",
    "complete business automation",
    "digital automation",
    "digital automation agency",
    "workflow automation",
    "web design",
    "web development",
    "branding studio",
    "digital branding agency",
    "digital branding",
    "logo design",
    "SEO services",
    "AI chat support",
    "mobile app development",
    "motion graphics",
    "social media marketing",
    "content writing",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Business Automation, AI, Web Design & Branding`,
    description: SITE.description,
    images: [{ url: "/og-cover.png", width: 1200, height: 630, alt: `${SITE.name}: twelve disciplines, wired into one team` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Business Automation, AI, Web Design & Branding`,
    description: SITE.description,
    images: ["/og-cover.png"],
  },
  alternates: { canonical: SITE.url, types: FEED_ALTERNATE },
  category: "technology",
  // Search engine ownership checks. Google Search Console is also verified by
  // public/google41ab058fd9bdfa9a.html; these meta tags are an extra method
  // and are only rendered when the matching Vercel env var is set.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && {
      other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION },
    }),
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/og-cover.png`,
  description: SITE.description,
  slogan: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phone,
  areaServed: [
    { "@type": "City", name: "Murrysville" },
    { "@type": "City", name: "Pittsburgh" },
    { "@type": "State", name: "Pennsylvania" },
    { "@type": "Country", name: "United States" },
    "Worldwide",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: SITE.email,
    telephone: SITE.phone,
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "AI Automation",
    "AI Chat Support",
    "AI Codebase Integration",
    "Web Design & Development",
    "Logo Design",
    "Digital Branding",
    "Brand Identity",
    "Content Writing",
    "SEO",
    "AEO (Answer Engine Optimization)",
    "Social Media Marketing",
    "Motion Graphics",
    "Mobile App Development",
    "SaaS Product Development",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "5010 Prides Ct",
    addressLocality: "Murrysville",
    addressRegion: "PA",
    postalCode: "15668",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.4284, longitude: -79.6976 },
  sameAs: Object.values(SITE.socials),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${SITE.name} services`,
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.short,
        url: `${SITE.url}/services/${service.slug}`,
      },
    })),
  },
  priceRange: "$$",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": `${SITE.url}/#organization` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${brand.variable} ${heading.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <ContactModalProvider>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <GoogleAnalytics />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ContactModal />
        <BackToTop />
        <PageTransition />
        <ScrollMotion />
        </ContactModalProvider>
      </body>
    </html>
  );
}
