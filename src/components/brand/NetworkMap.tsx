"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { CLUSTERS, SHORT_NAMES, clusterOf } from "@/data/clusters";

type Pt = { x: number; y: number };

const HUB: Pt = { x: 320, y: 300 };

const CLUSTER_PTS: Record<string, Pt> = {
  automate: { x: 200, y: 182 },
  build: { x: 448, y: 176 },
  brand: { x: 442, y: 426 },
  grow: { x: 196, y: 420 },
};

const SERVICE_PTS: Record<string, Pt> = {
  "ai-automation": { x: 84, y: 96 },
  "ai-chat-support": { x: 252, y: 64 },
  "ai-codebase-integration": { x: 74, y: 246 },
  "web-design-development": { x: 548, y: 84 },
  "mobile-app-development": { x: 580, y: 250 },
  "logo-design": { x: 584, y: 372 },
  branding: { x: 560, y: 506 },
  "motion-graphics": { x: 420, y: 548 },
  "content-writing": { x: 306, y: 520 },
  seo: { x: 68, y: 362 },
  "aeo-integration": { x: 84, y: 500 },
  "social-media-marketing": { x: 200, y: 552 },
};

/** Disciplines that routinely work together across clusters. */
const CROSS: [string, string][] = [
  ["ai-chat-support", "web-design-development"],
  ["content-writing", "seo"],
  ["motion-graphics", "social-media-marketing"],
];

function Edge({ a, b, on, dashed }: { a: Pt; b: Pt; on: boolean; dashed?: boolean }) {
  return (
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      pathLength={dashed ? undefined : 1}
      className={`edge ${dashed ? "edge-x" : ""} ${on ? "is-on" : ""}`}
      style={on ? { strokeWidth: 2.25 } : undefined}
    />
  );
}

/**
 * The brand's centrepiece: all twelve services drawn as one network around
 * the team. Pointing at (or tabbing to) a node lights its path to the hub
 * and shows what that service does.
 */
export default function NetworkMap() {
  const [active, setActive] = useState<string | null>(null);
  const activeService = SERVICES.find((s) => s.slug === active);
  const activeCluster = active ? clusterOf(active)?.id : null;

  // Stagger the node pop-in: clusters first, then services in reading order.
  const popDelay = (i: number) => `${0.35 + i * 0.045}s`;

  return (
    <div className="relative">
      <svg
        viewBox="0 0 640 610"
        className="draw-in h-auto w-full"
        role="group"
        aria-label="Map of NerdsTech services"
        onMouseLeave={() => setActive(null)}
      >
        {/* hub → clusters */}
        {CLUSTERS.map((c) => (
          <Edge key={`hc-${c.id}`} a={HUB} b={CLUSTER_PTS[c.id]} on={activeCluster === c.id} />
        ))}
        {/* clusters → services */}
        {CLUSTERS.flatMap((c) =>
          c.slugs.map((slug) => (
            <Edge key={`cs-${slug}`} a={CLUSTER_PTS[c.id]} b={SERVICE_PTS[slug]} on={active === slug} />
          ))
        )}
        {/* cross-discipline links */}
        {CROSS.map(([a, b]) => (
          <Edge
            key={`x-${a}-${b}`}
            a={SERVICE_PTS[a]}
            b={SERVICE_PTS[b]}
            on={active === a || active === b}
            dashed
          />
        ))}

        {/* cluster nodes */}
        {CLUSTERS.map((c, ci) => {
          const p = CLUSTER_PTS[c.id];
          const on = activeCluster === c.id;
          return (
            <g key={`cn-${c.id}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={6}
                className="node"
                style={{ animationDelay: popDelay(ci) }}
                fill={on ? "var(--color-steel)" : "var(--color-ink)"}
              />
              <text
                x={p.x}
                y={p.y - 14}
                textAnchor="middle"
                className="fill-steel-deep text-[14px] font-semibold"
              >
                {c.name}
              </text>
            </g>
          );
        })}

        {/* service nodes */}
        {SERVICES.map((s, si) => {
          const p = SERVICE_PTS[s.slug];
          if (!p) return null;
          const on = active === s.slug;
          const dim = active !== null && !on;
          const above = p.y < 130;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              aria-label={s.title}
              onMouseEnter={() => setActive(s.slug)}
              onFocus={() => setActive(s.slug)}
              onBlur={() => setActive(null)}
              className="outline-none"
            >
              {/* generous invisible hit area */}
              <circle cx={p.x} cy={p.y} r={30} fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={on ? 14 : 10}
                className="node"
                style={{ animationDelay: popDelay(CLUSTERS.length + si), transition: "r 0.15s ease" }}
                fill={on ? "var(--color-signal)" : "var(--color-paper)"}
                stroke="var(--color-ink)"
                strokeWidth={2}
              />
              <text
                x={p.x}
                y={above ? p.y - 20 : p.y + 32}
                textAnchor="middle"
                className={`hidden text-[17px] sm:block ${on ? "font-bold" : "font-medium"}`}
                fill={dim ? "#8a97b5" : "var(--color-ink)"}
              >
                {SHORT_NAMES[s.slug]}
              </text>
            </Link>
          );
        })}

        {/* the team, at the centre */}
        <g className="node" style={{ animationDelay: "0s" }}>
          <circle cx={HUB.x} cy={HUB.y} r={46} fill="var(--color-ink)" />
          <g transform={`translate(${HUB.x - 28} ${HUB.y - 28}) scale(0.875)`}>
            <g stroke="var(--color-paper)" strokeWidth="6" strokeLinecap="round" fill="none">
              <path d="M16 14v36M48 14v36M16 14l32 36" />
            </g>
            <g fill="var(--color-paper)">
              <circle cx="16" cy="14" r="5.5" />
              <circle cx="16" cy="50" r="5.5" />
              <circle cx="48" cy="14" r="5.5" />
              <circle cx="48" cy="50" r="5.5" />
            </g>
            <circle cx="32" cy="32" r="7.5" fill="var(--color-signal)" stroke="var(--color-ink)" strokeWidth="3" />
          </g>
        </g>
      </svg>

      {/* Caption: what the active node does */}
      <div className="mt-2 hidden min-h-[5.5rem] border-t border-line pt-4 sm:block" aria-live="polite">
        {activeService ? (
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-semibold">{activeService.title}</p>
              <p className="mt-1 max-w-md text-[15px] leading-snug text-muted">{activeService.short}</p>
            </div>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-steel" aria-hidden="true" />
          </div>
        ) : (
          <p className="max-w-md text-[15px] leading-snug text-muted">
            Twelve services, one team in the middle. Point at any node to see what it does, or open it
            for the full detail.
          </p>
        )}
      </div>
    </div>
  );
}
