import { FAQS } from "@/data/content";
import HoverFaq from "@/components/HoverFaq";
import { SITE } from "@/site";

export default function Faq() {
  return (
    <section aria-label="Frequently asked questions" className="pb-24 sm:pb-32">
      <div className="wrap grid gap-12 border-t border-line pt-24 sm:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="t-h2">Questions clients ask first.</h2>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
            Something else on your mind? Write to{" "}
            <a href={`mailto:${SITE.email}`} className="link">
              {SITE.email}
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <HoverFaq faqs={FAQS} idPrefix="home-faq" />
        </div>
      </div>
    </section>
  );
}
