import { Check } from "lucide-react";
import { PRICING } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";
import ContactButton from "@/components/contact/ContactButton";

export default function Pricing() {
  return (
    <section aria-label="Pricing" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHeading
          title="Clear starting prices. A fixed quote before we begin."
          sub="These are starting points, not ceilings. The number we agree on is the number you pay."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {PRICING.map((tier) => {
            const f = tier.featured;
            return (
              <article
                key={tier.name}
                className={`flex flex-col rounded-[var(--radius-card)] p-8 sm:p-10 ${
                  f ? "bg-ink text-paper" : "border border-line bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="t-h3">{tier.name}</h3>
                  {f && (
                    <span className="rounded-full bg-signal px-3 py-1 text-xs font-semibold text-ink">
                      Most chosen
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-[15px] ${f ? "text-on-ink" : "text-muted"}`}>{tier.blurb}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-tight">{tier.price}</span>
                  <span className={`text-sm ${f ? "text-on-ink" : "text-muted"}`}>{tier.period}</span>
                </p>
                <ul className={`mt-8 flex-1 space-y-3 border-t pt-8 ${f ? "border-ink-line" : "border-line"}`}>
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[15px]">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${f ? "text-signal" : "text-steel"}`}
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ContactButton className={`btn mt-10 w-full ${f ? "btn-signal" : "btn-ink"}`}>{tier.cta}</ContactButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
