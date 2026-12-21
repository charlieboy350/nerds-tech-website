import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import ContactButton from "@/components/contact/ContactButton";

const STEPS = [
  {
    title: "Audit",
    text: "We map your codebase and score each module for AI value against risk, so effort goes where it pays.",
  },
  {
    title: "Roadmap",
    text: "You approve an ordered plan: highest impact and lowest risk first. No open-ended billing.",
  },
  {
    title: "Integrate",
    text: "AI goes into one module at a time, wrapped in tests. Each is stable before the next begins.",
  },
  {
    title: "Hand over",
    text: "Docs and training for your team, so you own every line we touched and can extend it yourself.",
  },
];

/** Bringing AI into an existing product: a four-step sequence on a single line. */
export default function AiIntegration() {
  return (
    <section aria-label="AI codebase integration" className="bg-sunny py-24 [--color-line:#c9bc2f] sm:py-32">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="t-h2 text-balance">Already have a product? We add AI to it, one module at a time.</h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[17px] leading-relaxed text-muted">
              No rewrite. We study your codebase, find where AI actually pays off, and ship it in small,
              tested steps inside your repo and your process.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[15px] font-medium">
              <ShieldCheck className="size-4 text-steel" aria-hidden="true" />
              Your code stays yours, start to finish.
            </p>
          </div>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          <span data-motion="wire" className="absolute left-0 right-0 top-[11px] hidden h-px bg-line md:block" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[auto_1fr] gap-x-5 md:block">
              <span
                data-motion="node"
                className={`relative z-10 grid size-6 place-items-center rounded-full border-2 border-ink ${
                  i === STEPS.length - 1 ? "bg-deep" : "bg-sunny"
                }`}
                aria-hidden="true"
              />
              <div className="md:mt-6">
                <p className="text-sm font-semibold text-steel-deep">Step {i + 1}</p>
                <h3 className="t-h3 mt-1">{step.title}</h3>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <ContactButton className="btn btn-ink">Talk about your codebase</ContactButton>
          <Link href="/services/ai-codebase-integration" className="btn btn-line">
            How AI integration works
          </Link>
        </div>
      </div>
    </section>
  );
}
