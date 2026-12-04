import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb drawn as the brand's nodes and edges. */
export default function Trail({ crumbs, tone = "light" }: { crumbs: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-y-2 text-sm ${dark ? "text-on-ink" : "text-muted"}`}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.label} className="flex min-w-0 items-center">
              <span
                className={`mr-2 size-2 shrink-0 rounded-full ${
                  last ? "bg-signal" : dark ? "border border-on-ink" : "border-[1.5px] border-muted"
                }`}
                aria-hidden="true"
              />
              {c.href && !last ? (
                <Link href={c.href} className={dark ? "hover:text-paper" : "hover:text-ink"}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={`truncate ${dark ? "text-paper" : "text-ink"} max-w-[16rem] sm:max-w-md`}>
                  {c.label}
                </span>
              )}
              {!last && <span className={`mx-3 h-px w-6 ${dark ? "bg-ink-line" : "bg-line"}`} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
