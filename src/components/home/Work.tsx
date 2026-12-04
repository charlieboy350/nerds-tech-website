"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS, type Project } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

function Result({ text }: { text: string }) {
  return (
    <p className="mt-4 flex items-center gap-2.5 text-[15px] font-medium">
      <span className="size-2 shrink-0 rounded-full bg-signal ring-4 ring-signal/20" aria-hidden="true" />
      {text}
    </p>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-mist">
        <Image
          src={project.image}
          alt={`${project.client}: ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ objectPosition: project.imagePosition ?? "center" }}
        />
      </div>
      <p className="mt-6 text-sm font-semibold text-steel-deep">
        {project.client}
        <span className="font-normal text-muted"> in {project.category}</span>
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
            title="Recent work, and what it changed."
            sub="Every project here combined at least two of our disciplines. That overlap is where most of the results came from."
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
                    isActive ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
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
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-mist lg:col-span-8">
              <Image
                src={feature.image}
                alt={`${feature.client}: ${feature.title}`}
                fill
                priority={!showHeading}
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ objectPosition: feature.imagePosition ?? "center" }}
              />
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-steel-deep">
                {feature.client}
                <span className="font-normal text-muted"> in {feature.category}</span>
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
          <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}

        {limit < PROJECTS.length && (
          <div className="mt-16 flex justify-start">
            <Link href="/work" className="btn btn-line">
              All {PROJECTS.length} case studies
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
