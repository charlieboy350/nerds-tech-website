import { TESTIMONIALS } from "@/data/content";

/** Client words: one quote set large, the rest alongside. */
export default function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section aria-label="Client testimonials" className="py-24 sm:py-32">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <figure className="lg:col-span-7">
          <span className="block h-12 text-[6rem] font-bold leading-none text-steel" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="mt-8 text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-tight text-balance">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-8 text-[15px]">
            <span className="font-semibold">{lead.name}</span>
            <span className="text-muted">, {lead.role}</span>
          </figcaption>
        </figure>

        <div className="space-y-10 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-line lg:pl-10">
          {rest.map((t) => (
            <figure key={t.name} className="border-t border-line pt-8 first:border-t-0 first:pt-0">
              <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-4 text-[15px]">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted">, {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
