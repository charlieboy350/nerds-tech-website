import { SITE } from "@/site";
import ContactForm from "@/components/contact/ContactForm";
import Photo from "@/components/Photo";
import { TEAM_PHOTOS } from "@/data/photos";

/** Closing section: the form, with direct lines beside it. */
export default function ContactSection() {
  return (
    <section aria-label="Contact" id="contact" className="bg-deep py-24 text-paper sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="t-h2 text-balance">Tell us what you are building.</h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-on-ink">
            We reply within 24 hours with a plan and, where we can, a fixed quote. A person reads every
            message.
          </p>
          <dl className="mt-12 space-y-6 border-t border-ink-line pt-8 text-[15px]">
            <div>
              <dt className="text-on-ink">Email</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href={`mailto:${SITE.email}`} className="hover:text-signal">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-on-ink">Phone</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`} className="hover:text-signal">
                  {SITE.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-on-ink">Studio</dt>
              <dd className="mt-1 text-lg font-medium">{SITE.address}</dd>
            </div>
          </dl>
          <Photo photo={TEAM_PHOTOS.review} className="mt-12 aspect-[16/10]" sizes="(min-width: 1024px) 480px, 100vw" />
          <p className="mt-3 text-sm text-on-ink">Once we start, you are part of the team that builds it.</p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-ink-line p-6 sm:p-10 lg:col-span-7">
          <ContactForm idPrefix="section" tone="dark" />
        </div>
      </div>
    </section>
  );
}
