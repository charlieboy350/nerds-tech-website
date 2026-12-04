import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import Stats from "@/components/home/Stats";
import Process from "@/components/home/Process";
import Photo from "@/components/Photo";
import { TEAM_PHOTOS } from "@/data/photos";
import { SITE } from "@/site";

export const metadata: Metadata = {
  title: "About | The Studio Behind the Work",
  description:
    "NerdsTech is a full stack digital studio uniting AI, design, and engineering under one roof. Meet the team philosophy: one team, zero handoffs, outcomes over deliverables.",
  openGraph: {
    title: "About | The Studio Behind the Work",
    description:
      "NerdsTech is a full stack digital studio uniting AI, design, and engineering under one roof. Meet the team philosophy: one team, zero handoffs, outcomes over deliverables.",
  },
  alternates: { canonical: `${SITE.url}/about` },
};

const VALUES = [
  {
    title: "One team, zero handoffs",
    text: "Designers, engineers, and AI specialists sit together, literally and figuratively. Nothing gets lost translating between vendors because there are no vendors.",
  },
  {
    title: "Outcomes over deliverables",
    text: "A beautiful site that doesn't convert is a failure with nice typography. We measure ourselves on calls booked, sales made, and hours saved.",
  },
  {
    title: "Radical transparency",
    text: "Fixed quotes, shared timelines, and honest advice, including telling you when you don't need us. You always know what's happening and why.",
  },
  {
    title: "Partners, not providers",
    text: "Most clients stay for years across multiple projects. We succeed when you outgrow the thing we built and come back for the next one.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE.url}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        title="We started NerdsTech to end the five-vendor problem."
        sub="Good companies kept hiring a designer, a developer, an SEO agency and an automation consultant who never spoke to each other. We put all of that under one roof."
      />

      <section aria-label="Our story" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Photo photo={TEAM_PHOTOS.laughing} className="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 380px, 100vw" credit />
          </div>
          <div className="prose-nt max-w-[38rem] lg:col-span-7 lg:col-start-6">
            <p className="!text-[clamp(1.35rem,2.2vw,1.75rem)] !leading-snug !text-ink font-medium tracking-tight">
              Most agencies sell you a slice: a logo here, a website there, an ad campaign somewhere else.
              Then you become the project manager stitching it all together.
            </p>
            <p>
              We built {SITE.name} to be the opposite: one team that owns the whole picture. Our AI
              specialists automate the busywork, our designers make it look right, and our engineers make it
              fast. Because we work side by side, the brand, the site and the systems actually agree with each
              other.
            </p>
            <p>
              Today we work with startups finding their footing and established businesses modernising
              theirs, across retail, fitness, healthcare, real estate and hospitality. Different industries,
              the same promise: one team, no handoffs, and results you can measure.
            </p>
          </div>
        </div>
      </section>

      <Stats />

      <section aria-label="Our values" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="t-h2 max-w-2xl">Four things we will not trade away.</h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
            {VALUES.map((v) => (
              <article key={v.title} className="bg-paper p-8 sm:p-10">
                <span className="block size-3 rounded-full border-2 border-ink" aria-hidden="true" />
                <h3 className="t-h3 mt-6">{v.title}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />
    </>
  );
}
