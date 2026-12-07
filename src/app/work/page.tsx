import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Work from "@/components/home/Work";
import Testimonials from "@/components/home/Testimonials";
import { PROJECTS } from "@/data/content";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Case Studies and Results",
  description:
    "Selected NerdsTech projects across web apps, brand identities, mobile apps, SEO and AI automation, each with the problem, the build and the result.",
  path: "/work",
});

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
