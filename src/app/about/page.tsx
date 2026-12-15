import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import Stats from "@/components/home/Stats";
import Process from "@/components/home/Process";
import Photo from "@/components/Photo";
import { TEAM_PHOTOS } from "@/data/photos";
import { SITE } from "@/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us: One Studio, Zero Handoffs",
  description:
    "NerdsTech is a digital studio near Pittsburgh, PA. You join one team of AI specialists, designers and engineers who turn your idea into reality.",
  path: "/about",
  image: { url: "/og/team-laughing.jpg", width: 1200, height: 630, alt: "The NerdsTech team laughing together over laptops" },
});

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
    title: "You are part of the team",
    text: "Clients are not handed a ticket number. You join our team, share the same channel and the same plan, and we turn your idea into reality together. Most clients stay for years across multiple projects.",
  },
];

/**
 * Plain, quotable facts about the studio. Shown on the page and repeated as
 * FAQPage schema so search engines and AI answer engines (ChatGPT, Perplexity,
 * Google AI Overviews) can cite them directly.
 */
const FACTS = [
  {
    q: "What is NerdsTech?",
    a: `${SITE.name} is a full stack digital studio in Murrysville, Pennsylvania, near Pittsburgh. It provides AI automation, AI chat support, web design and development, mobile apps, branding, SEO and AEO, all delivered by one team.`,
  },
  {
    q: "Where is NerdsTech based?",
    a: `${SITE.name} is based at ${SITE.address}, east of Pittsburgh. It works with clients across the United States and worldwide.`,
  },
  {
    q: "What is it like to work with NerdsTech?",
    a: "You become part of the team. You join planning, see every design and sign off each step while designers, engineers and AI specialists turn your idea into reality. Every project follows four phases: Discover, Design, Build, and Launch and Grow.",
  },
  {
    q: "How is a NerdsTech project priced?",
    a: "Every project gets a fixed quote before work begins, and the agreed number is the number you pay. Consultations are free.",
  },
  {
    q: "Who owns the finished work?",
    a: "The client does, 100%. On final payment, all source code, designs and accounts transfer to the client, with no lock in.",
  },
  {
    q: "How do I contact NerdsTech?",
    a: `Email ${SITE.email}, call ${SITE.phone}, or use the form at ${SITE.url}/contact. Every inquiry gets a reply within 24 hours.`,
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE.url}/about#webpage`,
  url: `${SITE.url}/about`,
  name: `About ${SITE.name}`,
  about: { "@id": `${SITE.url}/#organization` },
  isPartOf: { "@id": `${SITE.url}/#website` },
};

const factsSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FACTS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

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
      <JsonLd data={aboutSchema} />
      <JsonLd data={factsSchema} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        title="We started NerdsTech to end the five-vendor problem."
        sub="Good companies kept hiring a designer, a developer, an SEO agency and an automation consultant who never spoke to each other. We put all of that under one roof."
      />

      <section aria-label="Our story" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Photo photo={TEAM_PHOTOS.laughing} className="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 380px, 100vw" />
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

      <section aria-label="NerdsTech at a glance" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="t-h2 max-w-2xl">NerdsTech at a glance.</h2>
          <dl className="mt-14 grid gap-x-16 gap-y-10 border-t border-line pt-10 md:grid-cols-2">
            {FACTS.map((f) => (
              <div key={f.q}>
                <dt className="t-h3">{f.q}</dt>
                <dd className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
