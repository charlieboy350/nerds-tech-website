import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Work from "@/components/home/Work";
import JsonLd from "@/components/JsonLd";
import { PROJECTS } from "@/data/content";
import { SITE } from "@/site";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: GroupSkope and Concept Projects",
  description:
    "GroupSkope, the WhatsApp group support product NerdsTech built and runs, plus concept projects showing how we approach web, mobile, brand, SEO and AI work.",
  path: "/work",
});

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE.url}/work#page`,
  url: `${SITE.url}/work`,
  name: `${SITE.name} work: GroupSkope and concept projects`,
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/work/${p.slug}`,
      name: p.kind === "concept" ? `Concept project: ${p.title}` : `${p.client}: ${p.title}`,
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
        title="Our product, and the work we want to do for you."
        sub="GroupSkope is our own live product. Every other project here is a concept project: a sample brief for a fictional business, showing how we would plan and build it."
      />
      <Work limit={PROJECTS.length} filterable showHeading={false} />
    </>
  );
}
