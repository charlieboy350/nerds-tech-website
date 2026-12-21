import { PROCESS } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

/** How a project runs: four phases on one rail. */
export default function Process() {
  return (
    <section aria-label="Our process" className="bg-deep py-24 text-paper sm:py-32">
      <div className="wrap">
        <SectionHeading
          tone="dark"
          title="You join our team. We turn your idea into reality."
          sub="You sit in on planning, see every design and sign off every step, like any other member of the team. So you always know what is happening and what comes next."
        />

        <ol className="mt-16 border-t border-ink-line">
          {PROCESS.map((phase, i) => (
            <li
              key={phase.step}
              className="grid gap-4 border-b border-ink-line py-10 md:grid-cols-12 md:gap-8"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span
                  data-motion="node"
                  className={`grid size-12 shrink-0 place-items-center rounded-full border text-lg font-semibold ${
                    i === PROCESS.length - 1 ? "border-signal bg-signal text-ink" : "border-ink-line text-paper"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="t-h3">{phase.title}</h3>
              </div>
              <p className="max-w-xl text-[17px] leading-relaxed text-on-ink md:col-span-7 md:col-start-6">
                {phase.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
