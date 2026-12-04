import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Work from "@/components/home/Work";
import Testimonials from "@/components/home/Testimonials";
import { PROJECTS } from "@/data/content";
import { SITE } from "@/site";

export const metadata: Metadata = {
  title: "Our Work | Case Studies & Selected Projects",
  description:
    "Selected NerdsTech projects: web apps, brand identities, mobile apps, SEO turnarounds, and AI automation rollouts, with the results to back them up.",
  openGraph: {
    title: "Our Work | Case Studies & Selected Projects",
    description:
      "Selected NerdsTech projects: web apps, brand identities, mobile apps, SEO turnarounds, and AI automation rollouts, with the results to back them up.",
  },
  alternates: { canonical: `${SITE.url}/work` },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        title="Work we are proud to put our name on."
        sub="Recent launches across web, brand, mobile and AI. Each one shipped on time and kept performing afterwards."
      />
      <Work limit={PROJECTS.length} filterable showHeading={false} />
      <div className="border-t border-line">
        <Testimonials />
      </div>
    </>
  );
}
