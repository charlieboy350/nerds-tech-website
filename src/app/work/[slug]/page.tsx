import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS, serviceSlugFor } from "@/data/content";
import { SITE } from "@/site";
import JsonLd from "@/components/JsonLd";
import Trail from "@/components/brand/Trail";
import ContactButton from "@/components/contact/ContactButton";
import ProjectCover from "@/components/work/ProjectCover";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Every part of this page depends on the slug, so there is no shared shell
// to prefetch across links; let navigations to it render per URL.
export const instant = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.client} | ${project.title} | Case Study`;
  const description = `${project.client} case study: ${project.description} Result: ${project.result}.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: `${SITE.url}${project.image}`, alt: `${project.client} | ${project.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE.url}${project.image}`],
    },
    alternates: { canonical: `${SITE.url}/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.client} | ${project.title}`,
    description: project.description,
    image: `${SITE.url}${project.image}`,
    author: { "@type": "Organization", name: "NerdsTech", url: SITE.url },
    publisher: { "@type": "Organization", name: "NerdsTech", url: SITE.url },
    mainEntityOfPage: `${SITE.url}/work/${project.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE.url}/work` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${project.client} | ${project.title}`,
        item: `${SITE.url}/work/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />

      {/* Hero */}
      <header className="pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="wrap">
          <Trail
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: project.client },
            ]}
          />
          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-semibold text-steel-deep">
              {project.client}
              <span className="font-normal text-muted">, {project.industry}</span>
            </p>
            <h1 className="t-hero mt-4 text-balance">{project.title}</h1>
            <p className="t-lede mt-6 max-w-2xl text-muted">{project.description}</p>
          </div>
        </div>
      </header>

      {/* Cover: the work itself */}
      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] sm:aspect-[16/9]">
          <ProjectCover slug={project.slug} />
        </div>
      </div>

      {/* At a glance */}
      <section aria-label="Project at a glance" className="wrap pt-12">
        <dl className="grid gap-x-8 gap-y-8 border-b border-line pb-12 text-[15px] sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="text-muted">Client</dt>
            <dd className="mt-1.5 font-medium">{project.client}</dd>
          </div>
          <div>
            <dt className="text-muted">Industry and year</dt>
            <dd className="mt-1.5 font-medium">
              {project.industry}, {project.year}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Timeline</dt>
            <dd className="mt-1.5 font-medium">{project.timeline}</dd>
          </div>
          <div>
            <dt className="text-muted">Our team</dt>
            <dd className="mt-1.5 font-medium">
              <ul>
                {project.team.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Built with</dt>
            <dd className="mt-1.5 font-medium">
              <ul>
                {project.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-5">
            <dt className="text-muted">Services</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.services.map((service) => {
                const slug = serviceSlugFor(service);
                const cls = "rounded-full border border-line px-3 py-1 text-sm";
                return slug ? (
                  <Link key={service} href={`/services/${slug}`} className={`${cls} hover:border-ink`}>
                    {service}
                  </Link>
                ) : (
                  <span key={service} className={cls}>
                    {service}
                  </span>
                );
              })}
            </dd>
          </div>
        </dl>
      </section>

      {/* Metrics */}
      <section aria-label="Key results" className="wrap">
        <dl className="grid grid-cols-2 gap-px border-b border-line bg-line lg:grid-cols-4">
          {project.metrics.map((metric, i) => (
            <div key={metric.label} className={`flex flex-col-reverse gap-1 bg-paper py-8 ${i % 2 === 1 ? "pl-6" : ""} ${i > 0 ? "lg:pl-8" : ""}`}>
              <dt className="text-[15px] text-muted">{metric.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-steel-deep sm:text-5xl">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview + challenge */}
      <section aria-label="Overview and challenge" className="py-20 sm:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="t-h3">Overview</h2>
            <div className="prose-nt mt-5 max-w-xl">
              {project.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="t-h3">The challenge</h2>
            <ul className="mt-5 border-t border-line">
              {project.challenge.map((item, i) => (
                <li key={i} className="flex gap-4 border-b border-line py-4 text-[16px] leading-relaxed">
                  <span className="mt-2 size-2 shrink-0 rounded-full border-[1.5px] border-ink" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we built */}
      <section aria-labelledby="built-title" className="bg-mist py-20 sm:py-28">
        <div className="wrap">
          <h2 id="built-title" className="t-h2 max-w-2xl">
            What we built.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
            {project.built.map((feature) => (
              <article key={feature.title} className="bg-paper p-8 sm:p-10">
                <span
                  className="block size-3 rounded-full"
                  style={{ background: project.brand.primary }}
                  aria-hidden="true"
                />
                <h3 className="t-h3 mt-6">{feature.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach: a real sequence */}
      <section aria-labelledby="approach-title" className="bg-ink py-20 text-paper sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="approach-title" className="t-h2">
              How we got there.
            </h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {project.approach.map((step, i) => (
              <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-10 last:pb-0">
                {i < project.approach.length - 1 && (
                  <span className="absolute left-6 top-12 bottom-0 w-px bg-ink-line" aria-hidden="true" />
                )}
                <span
                  className={`grid size-12 place-items-center rounded-full border text-lg font-semibold ${
                    i === project.approach.length - 1 ? "border-signal bg-signal text-ink" : "border-ink-line"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="pt-2.5">
                  <h3 className="t-h3">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-on-ink">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcome + testimonial */}
      <section aria-label="Outcome" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-steel-deep">The outcome</p>
            <p className="t-h2 mt-4 text-balance">{project.result}</p>
          </div>
          <figure className="lg:col-span-7 lg:col-start-6">
            <blockquote className="text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-snug tracking-tight">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[15px]">
              <span className="font-semibold">{project.testimonial.name}</span>
              <span className="text-muted">, {project.testimonial.role}</span>
            </figcaption>
            <ContactButton className="btn btn-ink mt-10">
              <span className="dot text-signal" aria-hidden="true" />
              Start a project like this
            </ContactButton>
          </figure>
        </div>
      </section>

      {/* Prev / Next */}
      <nav aria-label="More case studies" className="border-t border-line">
        <div className="wrap grid sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group flex items-center gap-4 border-b border-line py-10 sm:border-b-0 sm:border-r sm:pr-8">
            <ArrowLeft className="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted">Previous</span>
              <span className="mt-1 block text-lg font-semibold">{prev.client}: {prev.title}</span>
            </span>
          </Link>
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-end gap-4 py-10 text-right sm:pl-8">
            <span>
              <span className="block text-sm text-muted">Next</span>
              <span className="mt-1 block text-lg font-semibold">{next.client}: {next.title}</span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted group-hover:text-ink" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </>
  );
}
