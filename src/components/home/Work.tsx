"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, type Project } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";
import ProjectCover from "@/components/work/ProjectCover";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

function Result({ text }: { text: string }) {
  return (
    <p className="mt-4 flex items-center gap-2.5 text-[15px] font-medium">
      <span className="size-2 shrink-0 rounded-full bg-signal ring-4 ring-signal/20" aria-hidden="true" />
      {text}
    </p>
  );
}

/** "Our product" or "Concept project": says plainly what each project is. */
export function KindLabel({ project }: { project: Project }) {
  return (
    <span
      className={`ml-2 inline-block rounded-full border px-2 py-0.5 align-middle text-[12px] font-medium ${
        project.kind === "product" ? "border-signal text-ink" : "border-line text-muted"
      }`}
    >
      {project.kind === "product" ? "Our product" : "Concept project"}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div data-motion="cover" className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)]">
        <ProjectCover slug={project.slug} />
      </div>
      <p className="mt-6 text-sm font-semibold text-steel-deep">
        {project.client}
        <span className="font-normal text-muted">, {project.industry}</span>
        <KindLabel project={project} />
      </p>
      <h3 className="t-h3 mt-2">
        <Link href={`/work/${project.slug}`} className="before:absolute before:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {project.title}
        </Link>
      </h3>
      <Result text={project.result} />
    </article>
  );
}

export default function Work({
  limit = 5,
  filterable = false,
  showHeading = true,
}: {
  limit?: number;
  filterable?: boolean;
  showHeading?: boolean;
}) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);
  const projects = filtered.slice(0, limit);
  const [feature, ...rest] = projects;
  const countFor = (cat: string) =>
    cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section className={showHeading ? "py-24 sm:py-32" : "pt-12 pb-24 sm:pb-32"} aria-label="Selected work">
      <div className="wrap">
        {showHeading && (
          <SectionHeading
            title="Our product, and how we would build yours."
            sub="GroupSkope is our own live product. The rest are concept projects: sample briefs with fictional businesses, showing how we would approach the work."
          />
        )}

        {filterable && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  aria-pressed={isActive}
                  onClick={() => setActive(cat)}
                  className={`rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${
                    isActive ? "border-ink bg-deep text-paper" : "border-line text-ink hover:border-ink"
                  }`}
                >
                  {cat}
                  <span className={`ml-2 text-sm ${isActive ? "text-on-ink" : "text-muted"}`}>{countFor(cat)}</span>
                </button>
              );
            })}
          </div>
        )}

        {feature && (
          <article className={`group relative grid gap-8 lg:grid-cols-12 lg:items-end ${showHeading ? "mt-16" : "mt-10"}`}>
            <div data-motion="cover" className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] lg:col-span-8">
              <ProjectCover slug={feature.slug} />
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-steel-deep">
                {feature.client}
                <span className="font-normal text-muted">, {feature.industry}</span>
                <KindLabel project={feature} />
              </p>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-tight">
                <Link href={`/work/${feature.slug}`} className="before:absolute before:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {feature.title}
                </Link>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{feature.description}</p>
              <Result text={feature.result} />
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className={`mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 ${rest.length % 2 === 1 && rest.length > 1 ? "lg:grid-cols-3" : ""}`}>
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}

        {limit < PROJECTS.length && (
          <div className="mt-16 flex justify-start">
            <Link href="/work" className="btn btn-line">
              All {PROJECTS.length} projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
