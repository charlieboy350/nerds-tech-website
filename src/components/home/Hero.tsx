import Link from "next/link";
import { SERVICES } from "@/data/content";
import { CLUSTERS, SHORT_NAMES } from "@/data/clusters";
import ContactButton from "@/components/contact/ContactButton";
import NetworkMap from "@/components/brand/NetworkMap";

export default function Hero() {
  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24" aria-label="Introduction">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h1 className="t-hero text-balance">
            Twelve disciplines, wired into one team.
          </h1>
          <p className="t-lede mt-8 max-w-[34rem] text-muted">
            NerdsTech builds complete business automation, websites, brands and apps in one studio. From day one you are
            part of our team: you bring the idea, we bring designers, engineers and AI specialists, and
            together we turn it into reality.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ContactButton className="btn btn-ink">
              <span className="dot text-signal" aria-hidden="true" />
              Start a project
            </ContactButton>
            <Link href="/work" className="btn btn-line">
              See our work
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted">Fixed quotes. Replies within 24 hours.</p>
        </div>

        <div className="lg:col-span-6">
          <NetworkMap />
          {/* Small screens: node labels are hidden, so list the clusters as text */}
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:hidden">
            {CLUSTERS.map((c) => (
              <div key={c.id}>
                <p className="text-sm font-semibold text-steel-deep">{c.name}</p>
                <ul className="mt-1.5 space-y-1">
                  {c.slugs.map((slug) => (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className="text-[15px] text-ink">
                        {SHORT_NAMES[slug] ?? SERVICES.find((s) => s.slug === slug)?.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
