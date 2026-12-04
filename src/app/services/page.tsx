import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/data/content";
import { CLUSTERS, servicesIn } from "@/data/clusters";
import { SITE } from "@/site";
import Photo from "@/components/Photo";
import { servicePhoto } from "@/data/photos";

export const metadata: Metadata = {
  title: "Services | AI Automation, Web Design, Branding & More",
  description:
    "Explore all 12 NerdsTech services: AI automation, AI chat support, AI codebase integration, web design & development, logo & branding, SEO, AEO integration, content, social media, motion graphics, and mobile apps.",
  openGraph: {
    title: "Services | AI Automation, Web Design, Branding & More",
    description:
      "All 12 NerdsTech services in one place: AI automation, AI chat support, AI codebase integration, web design & development, branding, SEO, AEO integration, content, social media, motion graphics, and mobile apps.",
  },
  alternates: { canonical: `${SITE.url}/services` },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.long,
      provider: { "@id": `${SITE.url}/#organization` },
      url: `${SITE.url}/services/${s.slug}`,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[servicesSchema, breadcrumbSchema]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Everything a growing business needs, run by one team."
        sub={`${SERVICES.length} services in four branches. Each works on its own, and they are built to connect, so your brand, website and automation agree with each other.`}
      >
        <ul className="mt-14 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[15px] font-medium hover:border-ink">
                <span className="size-2 rounded-full bg-steel" aria-hidden="true" />
                {c.name}
                <span className="text-muted">{c.slugs.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {CLUSTERS.map((cluster, ci) => (
        <section
          key={cluster.id}
          id={cluster.id}
          aria-labelledby={`${cluster.id}-title`}
          className={`scroll-mt-20 py-20 sm:py-28 ${ci % 2 === 1 ? "bg-mist" : ""}`}
        >
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <span className="block size-3 rounded-full bg-signal ring-4 ring-signal/20" aria-hidden="true" />
                <h2 id={`${cluster.id}-title`} className="t-h2 mt-6">
                  {cluster.name}
                </h2>
                <p className="mt-4 max-w-xs text-[17px] leading-relaxed text-muted">{cluster.line}</p>
              </div>
            </div>

            <ol className="border-t border-line lg:col-span-8">
              {servicesIn(cluster).map((service) => (
                <li key={service.slug} id={service.slug} className="scroll-mt-24 border-b border-line py-10">
                  <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
                    {servicePhoto(service.slug) && (
                      <Link href={`/services/${service.slug}`} tabIndex={-1} aria-hidden="true">
                        <Photo photo={servicePhoto(service.slug)} className="aspect-[4/3] md:aspect-[4/5]" sizes="(min-width: 768px) 224px, 100vw" />
                      </Link>
                    )}
                    <div>
                      <div className="flex items-center gap-3">
                        <service.icon className="size-5 text-steel" aria-hidden="true" />
                        <h3 className="t-h3">
                          <Link href={`/services/${service.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                            {service.title}
                          </Link>
                        </h3>
                      </div>
                      <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">{service.long}</p>
                      <p className="mt-6 text-sm font-semibold">Included</p>
                      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-3 text-[15px]">
                            <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-steel" aria-hidden="true" />
                            {d}
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${service.slug}`} className="link mt-6 inline-block text-[15px]">
                        Problems it solves, and how
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
    </>
  );
}
