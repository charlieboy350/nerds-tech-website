import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import HoverFaq from "@/components/HoverFaq";
import Trail from "@/components/brand/Trail";
import { SERVICES, PROJECTS } from "@/data/content";
import { getServiceDetail } from "@/data/service-details";
import { clusterOf, servicesIn } from "@/data/clusters";
import { postsForService } from "@/data/blog";
import { SITE } from "@/site";
import ContactButton from "@/components/contact/ContactButton";
import ProjectCover from "@/components/work/ProjectCover";
import Photo from "@/components/Photo";
import { servicePhoto } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

// Every part of this page depends on the slug, so there is no shared shell
// to prefetch across links; let navigations to it render per URL.
export const instant = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  const photo = servicePhoto(service.slug);
  return pageMetadata({
    title: service.seoTitle ?? `${service.title} Services`,
    shareTitle: `${service.title} | ${SITE.name}`,
    description: service.meta ?? service.long,
    path: `/services/${service.slug}`,
    keywords: [service.title.toLowerCase(), `${service.title.toLowerCase()} agency`, "nerdstech"],
    image: photo
      ? { url: `/og/${service.slug}.jpg`, width: 1200, height: 630, alt: photo.alt }
      : undefined,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const detail = getServiceDetail(slug);
  const Icon = service.icon;
  const photo = servicePhoto(service.slug);
  const url = `${SITE.url}/services/${service.slug}`;
  const related = service.relatedProject
    ? PROJECTS.find((p) => p.slug === service.relatedProject)
    : undefined;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.long,
    provider: { "@id": `${SITE.url}/#organization` },
    url,
    areaServed: "Worldwide",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: url },
    ],
  };

  const faqSchema = detail
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const cluster = clusterOf(service.slug);
  const guides = postsForService(service.slug, 8);
  const siblings = cluster ? servicesIn(cluster).filter((s) => s.slug !== service.slug) : [];

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]} />

      {/* Hero */}
      <header className="border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="wrap">
          <Trail
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {cluster && (
                <Link
                  href={`/services#${cluster.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-steel-deep hover:border-ink"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {cluster.name}
                </Link>
              )}
              <h1 className="t-hero mt-6 text-balance">{service.title}</h1>
              <p className="t-lede mt-6 max-w-2xl text-muted">{service.long}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ContactButton className="btn btn-ink">
                  <span className="dot text-signal" aria-hidden="true" />
                  Start a project
                </ContactButton>
                <Link href="/services" className="btn btn-line">
                  All services
                </Link>
              </div>
            </div>

            <aside className="rounded-[var(--radius-card)] bg-deep p-8 text-paper lg:col-span-4 lg:col-start-9 lg:self-start">
              <h2 className="font-semibold">What you get</h2>
              <ul className="rail mt-5 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="relative flex items-start gap-4 text-[15px]">
                    <span className="relative z-10 mt-[0.3rem] ml-[0.4rem] size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              {siblings.length > 0 && cluster && (
                <div className="mt-8 border-t border-ink-line pt-6">
                  <p className="text-sm text-on-ink">Often paired with</p>
                  <ul className="mt-2 space-y-1.5">
                    {siblings.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="text-[15px] font-medium hover:text-signal">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {cluster.hub && (
                    <Link href={cluster.hub.href} className="mt-4 inline-block text-[15px] font-semibold text-signal hover:underline hover:underline-offset-4">
                      {cluster.hub.label}
                    </Link>
                  )}
                </div>
              )}
            </aside>
          </div>
          {photo && (
            <div className="mt-16">
              <Photo photo={photo} className="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1280px) 1200px, 100vw" priority />
            </div>
          )}
        </div>
      </header>

      {/* Problems & solutions */}
      {detail && detail.problems.length > 0 && (
        <section aria-labelledby="problems-title" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 id="problems-title" className="t-h2 max-w-2xl text-balance">
              Sound familiar? Here is how we fix it.
            </h2>
            <div className="mt-14 border-t border-line">
              <div className="hidden grid-cols-12 gap-8 border-b border-line py-4 text-sm text-muted md:grid">
                <p className="col-span-5">The problem</p>
                <p className="col-span-6 col-start-7">What we do about it</p>
              </div>
              {detail.problems.map((problem) => (
                <article key={problem.title} className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-5">
                    <h3 className="t-h3">{problem.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-muted">{problem.description}</p>
                  </div>
                  <div className="relative hidden md:col-span-1 md:block" aria-hidden="true">
                    <span className="absolute left-0 right-0 top-3 h-px bg-line" />
                    <span className="absolute -left-1 top-2 size-2 rounded-full border-[1.5px] border-muted bg-paper" />
                    <span className="absolute -right-1 top-2 size-2 rounded-full bg-steel" />
                  </div>
                  <p className="text-[16px] leading-relaxed md:col-span-6">
                    <span className="mb-2 block text-sm font-semibold text-steel-deep md:hidden">What we do about it</span>
                    {problem.solution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related case study */}
      {related && (
        <section aria-label="Related work" className="bg-mist py-20 sm:py-28">
          <div className="wrap">
            <Link href={`/work/${related.slug}`} className="group grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] lg:col-span-7">
                <ProjectCover slug={related.slug} />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-sm font-semibold text-steel-deep">
                  {related.kind === "concept" ? "See it in a concept project" : "See it in our own product"}
                </p>
                <h2 className="t-h2 mt-4 text-balance">
                  {related.kind === "concept" ? related.title : `${related.client}: ${related.title}`}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{related.description}</p>
                <p className="mt-6 flex items-center gap-2.5 font-medium">
                  <span className="size-2 rounded-full bg-signal ring-4 ring-signal/20" aria-hidden="true" />
                  {related.result}
                  {related.kind === "concept" && <span className="text-muted">(fictional business)</span>}
                </p>
                <span className="link mt-8 inline-flex items-center gap-1.5">
                  {related.kind === "concept" ? "See the concept" : "Read how we built it"} <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Guides from the blog */}
      {guides.length > 0 && (
        <section aria-labelledby="guides-title" className="border-t border-line py-20 sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="guides-title" className="t-h2 text-balance">
                Guides on {service.title}
              </h2>
              <Link href="/blog" className="link mt-6 inline-block text-[15px]">
                All articles
              </Link>
            </div>
            <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
              {guides.map((g) => (
                <li key={g.slug} className="border-b border-line">
                  <Link href={`/blog/${g.slug}`} className="group flex items-start justify-between gap-6 py-5">
                    <span className="text-[17px] font-medium leading-snug group-hover:text-steel-deep">{g.title}</span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      {detail && detail.faqs.length > 0 && (
        <section aria-labelledby="faq-title" className="py-20 sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <h2 id="faq-title" className="t-h2 lg:col-span-4">
              Questions about {service.title}
            </h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <HoverFaq faqs={detail.faqs} idPrefix="svc-faq" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
