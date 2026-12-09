import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import HoverFaq from "@/components/HoverFaq";
import Photo from "@/components/Photo";
import ContactButton from "@/components/contact/ContactButton";
import ProjectCover from "@/components/work/ProjectCover";
import { PROJECTS, SERVICES } from "@/data/content";
import { SERVICE_PHOTOS } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/site";

const PATH = "/digital-branding";

const DEFINITION =
  "Digital branding is how a business looks, sounds and behaves everywhere people meet it online: the logo and visual identity, the voice in its copy, its website, social channels, video and search listings. Done well, every one of those touchpoints feels like the same company, so people recognise it, remember it and trust it faster.";

export const metadata: Metadata = pageMetadata({
  title: "Digital Branding Agency: Identity, Voice & Assets",
  shareTitle: `Digital Branding | ${SITE.name}`,
  description:
    "NerdsTech is a digital branding agency: strategy, logo, visual identity, voice, website, social and motion built by one team, so your brand reads the same everywhere.",
  path: PATH,
  keywords: [
    "digital branding",
    "digital branding agency",
    "digital brand identity",
    "online brand identity",
    "brand identity design",
    "branding for small business",
    "rebranding agency",
  ],
  image: { url: "/og/branding.jpg", width: 1200, height: 630, alt: SERVICE_PHOTOS.branding.alt },
});

/** The services that make up a digital brand, and the job each one does in it. */
const PARTS: { slug: string; role: string }[] = [
  { slug: "branding", role: "The system: strategy, palette, typography, imagery rules and voice, written into guidelines your whole team can follow." },
  { slug: "logo-design", role: "The mark: a logo suite that works from a 16px browser tab to a billboard, with every file format you need." },
  { slug: "content-writing", role: "The voice in practice: website copy, taglines and messaging that sound like one company, on every page." },
  { slug: "web-design-development", role: "The home base: a fast website built on the identity, where most people decide whether to trust you." },
  { slug: "social-media-marketing", role: "The daily presence: templates and campaigns that keep your feeds recognisable without starting from scratch." },
  { slug: "motion-graphics", role: "The brand in motion: logo animations, explainers and social clips that keep the identity consistent on video." },
];

const STEPS = [
  { title: "Discover", time: "Week 1", text: "Interviews, competitor review and an audit of every place your brand already appears, so we know what to keep and what to fix." },
  { title: "Define", time: "Week 2", text: "Positioning, audience, personality and voice, agreed in writing before any design starts. This is what keeps later decisions quick." },
  { title: "Design", time: "Weeks 3–5", text: "Logo concepts, then the full identity: colour, type, imagery and layout rules, tested on real pages, posts and documents." },
  { title: "Deploy", time: "Weeks 5–8", text: "Guidelines, templates and assets delivered, then rolled out across your website, social profiles, search listings and documents." },
];

const DELIVERABLES = [
  "Brand strategy and positioning",
  "Logo suite and favicon",
  "Colour palette and typography",
  "Tone of voice and messaging",
  "Brand guidelines document",
  "Social media templates",
  "Website design system",
  "Logo animation and motion rules",
  "Email signature and document templates",
  "Search and social profile refresh",
];

const FAQS = [
  {
    q: "What is digital branding?",
    a: DEFINITION,
  },
  {
    q: "How is digital branding different from a logo or brand identity?",
    a: "A logo is one mark. A brand identity is the system around it: colours, type, imagery and voice. Digital branding is that system applied and kept consistent across every online touchpoint: your website, social profiles, ads, emails, video and search listings. Most problems we fix are not a bad logo but an identity that was never carried through to those places.",
  },
  {
    q: "How long does a digital branding project take?",
    a: "Most projects take six to eight weeks from discovery to rollout. A focused refresh of an existing brand can take three to four weeks. You get a fixed timeline with the fixed quote, before work starts.",
  },
  {
    q: "How much does digital branding cost?",
    a: "Brand starter kits start from $1,900. A full digital branding project, with strategy, identity, guidelines, website and social rollout, is quoted after a free discovery call, and the number we agree is the number you pay.",
  },
  {
    q: "Can you refresh our existing brand instead of starting over?",
    a: "Yes, and it is often the better choice. We audit what you have, keep what people already recognise, and fix what is inconsistent or dated.",
  },
  {
    q: "Do we need a new website as part of digital branding?",
    a: "Not always. If your site is sound, we apply the new identity to it. If it is slow or hard to update, we can rebuild it as part of the same project, so the brand and the site launch together.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
    { "@type": "ListItem", position: 3, name: "Digital Branding", item: `${SITE.url}${PATH}` },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Branding",
  serviceType: "Digital branding",
  description: DEFINITION,
  url: `${SITE.url}${PATH}`,
  image: `${SITE.url}/og/branding.jpg`,
  provider: { "@id": `${SITE.url}/#organization` },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital branding services",
    itemListElement: PARTS.map((p) => {
      const s = SERVICES.find((x) => x.slug === p.slug);
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s?.title, url: `${SITE.url}/services/${p.slug}` },
      };
    }),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function DigitalBrandingPage() {
  const project = PROJECTS.find((p) => p.slug === "atelier-north");
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Digital Branding" }]}
        title="Digital branding that looks like one company, everywhere."
        sub="Strategy, logo, identity, voice, website, social and motion, built by one team so nothing drifts between vendors."
      >
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ContactButton className="btn btn-ink">
            <span className="dot text-signal" aria-hidden="true" />
            Start a branding project
          </ContactButton>
          <a href="#included" className="btn btn-line">
            What is included
          </a>
        </div>
      </PageHero>

      {/* Answer first: the definition engines and readers are looking for */}
      <section aria-labelledby="what-title" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 id="what-title" className="t-h2 text-balance">
              What is digital branding?
            </h2>
            <p className="mt-6 text-[clamp(1.2rem,1.8vw,1.4rem)] font-medium leading-snug tracking-tight">{DEFINITION}</p>
            <div className="prose-nt mt-6 max-w-[38rem]">
              <p>
                Most businesses do not have a branding problem so much as a consistency problem. The logo was
                designed by one freelancer, the website by an agency, the social posts by whoever had time. Each
                piece is fine on its own, and together they look like three different companies.
              </p>
              <p>
                Our digital branding work fixes that at the root: we define the brand once, design the identity
                around it, and then carry it through every place your customers actually see it.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Photo photo={SERVICE_PHOTOS.branding} className="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 480px, 100vw" priority credit />
          </div>
        </div>
      </section>

      {/* What is included */}
      <section id="included" aria-labelledby="included-title" className="scroll-mt-20 bg-mist py-20 sm:py-28">
        <div className="wrap">
          <h2 id="included-title" className="t-h2 max-w-2xl text-balance">
            Six disciplines, one brand.
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
            Use the parts you need. Each one is also a service of its own, if you only need one piece.
          </p>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PARTS.map((part) => {
              const s = SERVICES.find((x) => x.slug === part.slug);
              const photo = SERVICE_PHOTOS[part.slug];
              if (!s) return null;
              return (
                <article key={part.slug} className="group relative">
                  {photo && <Photo photo={photo} className="aspect-[16/10]" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />}
                  <h3 className="t-h3 mt-6">
                    <Link href={`/services/${s.slug}`} className="before:absolute before:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-muted">{part.role}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it runs: a real sequence, so it is numbered */}
      <section aria-labelledby="process-title" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="process-title" className="t-h2 max-w-2xl text-balance">
            How a digital branding project runs.
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="bg-paper p-8">
                <p className="text-sm font-semibold text-steel-deep">
                  {i + 1}. {step.time}
                </p>
                <h3 className="t-h3 mt-3">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables */}
      <section aria-labelledby="deliverables-title" className="bg-ink py-20 text-paper sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="deliverables-title" className="t-h2 text-balance">
              What you walk away with.
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-on-ink">
              Everything is yours on final payment: source files, templates and accounts, with notes on font licences.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7">
            {DELIVERABLES.map((d) => (
              <li key={d} className="flex items-start gap-3 border-b border-ink-line pb-4 text-[16px]">
                <span className="mt-[0.5rem] size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related work */}
      {project && (
        <section aria-label="Related work" className="py-20 sm:py-28">
          <div className="wrap">
            <Link href={`/work/${project.slug}`} className="group grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] lg:col-span-7">
                <ProjectCover slug={project.slug} />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-sm font-semibold text-steel-deep">Digital branding in a real project</p>
                <h2 className="t-h2 mt-4 text-balance">
                  {project.client}: {project.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{project.description}</p>
                <span className="link mt-8 inline-flex items-center gap-1.5">
                  Read the case study <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="t-h2">
              Questions about digital branding
            </h2>
            <Link href="/blog/what-is-digital-branding" className="link mt-6 inline-block text-[15px]">
              Read the full guide to digital branding
            </Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <HoverFaq faqs={FAQS} idPrefix="db-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
