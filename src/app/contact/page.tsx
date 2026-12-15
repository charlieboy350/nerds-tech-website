import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, Phone, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import { SITE } from "@/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Start Your Project",
  description:
    "Contact NerdsTech, a digital studio in Murrysville near Pittsburgh, PA. Tell us what you are building and we reply within 24 hours with a plan and a quote.",
  path: "/contact",
  image: { url: "/og/team-review.jpg", width: 1200, height: 630, alt: "The NerdsTech team reviewing work together" },
});

const INFO = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\d]/g, "")}` },
  { icon: MapPin, label: "Office", value: SITE.address },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Let's build something worth talking about."
        sub="Tell us where you want to go. We'll map the quickest route there and send a fixed quote."
      />

      <section className="py-16 sm:py-24" aria-label="Contact form and details">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h3">Reach us directly</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">
              We reply within 24 hours, usually sooner.
            </p>
            <dl className="mt-10 border-t border-line">
              {INFO.map((item) => (
                <div key={item.label} className="border-b border-line py-5">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    <item.icon className="size-4 text-steel" aria-hidden="true" />
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-lg font-medium">
                    {item.href ? (
                      <a href={item.href} className="hover:text-steel-deep">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <h2 className="t-h3">Start a project</h2>
            <p className="mt-2 text-[15px] text-muted">A few details help us reply with something useful.</p>
            <div className="mt-8">
              <ContactForm idPrefix="page" tone="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
