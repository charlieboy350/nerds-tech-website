import type { ReactNode } from "react";
import Trail, { type Crumb } from "@/components/brand/Trail";

interface PageHeroProps {
  title: string;
  sub?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

/** Inner-page opening: trail, large headline, and an offset lede. */
export default function PageHero({ title, sub, crumbs, children }: PageHeroProps) {
  return (
    <section className="border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-20" aria-label="Page introduction">
      <div className="wrap">
        {crumbs && <Trail crumbs={crumbs} />}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-16">
          <h1 className={`t-hero text-balance ${sub ? "lg:col-span-7" : "lg:col-span-10"}`}>{title}</h1>
          {sub && (
            <p className="t-lede max-w-xl text-muted lg:col-span-5 lg:pb-2">{sub}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
