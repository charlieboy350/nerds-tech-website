import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Work from "@/components/home/Work";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import AiIntegration from "@/components/home/AiIntegration";
import Pricing from "@/components/home/Pricing";
import LatestPosts from "@/components/home/LatestPosts";
import Faq from "@/components/home/Faq";
import ContactSection from "@/components/home/ContactSection";
import JsonLd from "@/components/JsonLd";
import { FAQS } from "@/data/content";
import { SITE } from "@/site";
import { FEED_ALTERNATE } from "@/lib/seo";

export const metadata: Metadata = {
  // `absolute` bypasses the root layout's `%s | ${SITE.name}` template, which would
  // otherwise duplicate the brand suffix on the home page title.
  title: {
    absolute: `${SITE.name} | AI Automation, Web Design & Branding Studio`,
  },
  description:
    "One studio for AI automation, web design & development, branding, SEO, and mobile apps. 12 services, 1 team, zero handoffs. Get a free consultation today.",
  alternates: { canonical: SITE.url, types: FEED_ALTERNATE },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero />
      <Stats />
      <Services />
      <Work limit={5} />
      <Process />
      <Testimonials />
      <AiIntegration />
      <Pricing />
      <LatestPosts />
      <Faq />
      <ContactSection />
    </>
  );
}
