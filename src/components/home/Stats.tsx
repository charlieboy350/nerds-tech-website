import { STATS } from "@/data/content";

/** Quiet proof row: figures set in type, no counters. */
export default function Stats({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const cell = dark ? "bg-deep" : "bg-paper";
  return (
    <section aria-label="Studio in numbers" className={dark ? "bg-deep text-paper" : ""}>
      <div className="wrap">
        <dl
          className={`grid grid-cols-2 gap-px border-y lg:grid-cols-4 ${
            dark ? "border-ink-line bg-ink-line" : "border-line bg-line"
          }`}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-1 py-8 sm:py-10 ${cell} ${
                i % 2 === 1 ? "pl-6 sm:pl-10" : "lg:pl-10"
              } ${i === 0 ? "lg:!pl-0" : ""}`}
            >
              <dt className={`text-[15px] ${dark ? "text-on-ink" : "text-muted"}`}>{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {stat.prefix ?? ""}
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
