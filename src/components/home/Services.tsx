import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLUSTERS, servicesIn } from "@/data/clusters";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import { servicePhoto } from "@/data/photos";

/** The twelve services, organised as the four branches of the network. */
export default function Services() {
  return (
    <section aria-label="Services" className="bg-deep py-24 text-paper sm:py-32">
      <div className="wrap">
        <SectionHeading
          tone="dark"
          title="Four branches. One team behind all of them."
          sub="Use one service on its own, or connect several into a single build. Either way the same people carry it from plan to launch."
        />

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((cluster) => (
            <div key={cluster.id}>
              <Photo photo={servicePhoto(cluster.slugs[0])} className="mb-8 aspect-[4/3]" sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" />
              <div className="flex items-center gap-3">
                <span data-motion="node" className="size-3 rounded-full bg-signal" aria-hidden="true" />
                <span data-motion="wire" className="h-px flex-1 bg-ink-line" aria-hidden="true" />
              </div>
              <h3 className="t-h3 mt-5">{cluster.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-on-ink">{cluster.line}</p>

              <ul className="mt-6 border-t border-ink-line">
                {servicesIn(cluster).map((s) => (
                  <li key={s.slug} className="border-b border-ink-line">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex items-start justify-between gap-4 py-4"
                    >
                      <span>
                        <span className="block font-semibold group-hover:text-signal">{s.title}</span>
                        <span className="mt-1 block text-sm leading-snug text-on-ink">{s.short}</span>
                      </span>
                      <ArrowUpRight
                        className="mt-0.5 size-4 shrink-0 text-on-ink group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              {cluster.hub && (
                <Link href={cluster.hub.href} className="mt-5 inline-block text-sm font-semibold text-signal hover:underline hover:underline-offset-4">
                  {cluster.hub.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
