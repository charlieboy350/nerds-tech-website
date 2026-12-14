import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { formatDate } from "@/data/blog";
import { SITE } from "@/site";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

/** Shared layout for the privacy policy and terms: a hero and plain sections. */
export default function LegalPage({
  title,
  sub,
  path,
  updated,
  sections,
}: {
  title: string;
  sub: string;
  /** Path from the site root, such as "/privacy". */
  path: string;
  /** When the text last changed (YYYY-MM-DD). */
  updated: string;
  sections: LegalSection[];
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE.url}${path}` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: title }]} title={title} sub={sub} />

      <div className="wrap py-16 sm:py-24">
        <div className="max-w-[44rem]">
          <p className="text-[15px] text-muted">Last updated {formatDate(updated)}</p>
          {sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-[1.5rem] font-semibold leading-tight tracking-tight">{section.heading}</h2>
              <div className="prose-nt mt-4">
                {section.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-5 space-y-3 border-l-2 border-line pl-6">
                  {section.list.map((item, i) => (
                    <li key={i} className="relative text-[1.05rem] leading-relaxed text-[#2b3858]">
                      <span className="absolute -left-[1.85rem] top-[0.6rem] size-2.5 rounded-full bg-steel" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section className="mt-12">
            <h2 className="text-[1.5rem] font-semibold leading-tight tracking-tight">Contact</h2>
            <div className="prose-nt mt-4">
              <p>
                Questions about this page? Write to{" "}
                <a href={`mailto:${SITE.email}`} className="link">
                  {SITE.email}
                </a>{" "}
                or to {SITE.name}, {SITE.address}.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
