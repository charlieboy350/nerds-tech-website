import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Work from "@/components/home/Work";
import Testimonials from "@/components/home/Testimonials";
import JsonLd from "@/components/JsonLd";
import { PROJECTS } from "@/data/content";
import { SITE } from "@/site";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Case Studies and Results",
  description:
    "Selected NerdsTech projects across web apps, brand identities, mobile apps, SEO and AI automation, each with the problem, the build and the result.",
  path: "/work",
});

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE.url}/work#page`,
  url: `${SITE.url}/work`,
  name: `${SITE.name} case studies`,
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/work/${p.slug}`,
      name: p.title,
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Work", item: `${SITE.url}/work` },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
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
