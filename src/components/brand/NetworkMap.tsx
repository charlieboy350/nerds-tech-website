"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { CLUSTERS, SHORT_NAMES, clusterOf } from "@/data/clusters";
import { PULSES, SPARKS, runNetwork, type NetworkNode, type Phase } from "@/components/brand/network-engine";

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

/** Where the visitor joins: the socket for the team's loose cable. */
const YOU: Pt = { x: 484, y: 316 };

// The same network as data, for the animation. Order matters: nodes are
// looked up by index, and edges are drawn in this order.
const NODE_IDS = ["hub", ...CLUSTERS.map((c) => c.id), ...SERVICES.filter((s) => SERVICE_PTS[s.slug]).map((s) => s.slug), "you"];
const nodeIndex = (id: string) => NODE_IDS.indexOf(id);
const NODES: NetworkNode[] = NODE_IDS.map((id) => {
  if (id === "hub") return HUB;
  if (id === "you") return { ...YOU, loose: true };
  return CLUSTER_PTS[id] ?? SERVICE_PTS[id];
});

interface MapEdge {
  a: number;
  b: number;
  /** The cluster or services whose highlight also lights this edge. */
  cluster?: string;
  slugs?: string[];
  dashed?: boolean;
}
const EDGES: MapEdge[] = [
  ...CLUSTERS.map((c) => ({ a: 0, b: nodeIndex(c.id), cluster: c.id })),
  ...CLUSTERS.flatMap((c) => c.slugs.map((slug) => ({ a: nodeIndex(c.id), b: nodeIndex(slug), slugs: [slug] }))),
  ...CROSS.map(([a, b]) => ({ a: nodeIndex(a), b: nodeIndex(b), slugs: [a, b], dashed: true })),
];

/**
 * The brand's centrepiece: all twelve services drawn as one network around
 * the team. Pointing at (or tabbing to) a node lights its path to the hub
 * and shows what that service does. The nodes give way to the cursor, and the
 * team's loose cable can be plugged into "You".
 */
export default function NetworkMap() {
  const [active, setActive] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("wiring");
  const svgRef = useRef<SVGSVGElement>(null);
  const pressRef = useRef<() => void>(() => {});
  const loose = phase === "loose";

  useEffect(() => {
    if (!svgRef.current) return;
    const network = runNetwork(svgRef.current, {
      nodes: NODES,
      edges: EDGES,
      anchor: nodeIndex("hub"),
      socket: nodeIndex("you"),
      cable: 180,
      // Gentle, because most of these nodes are links to click.
      push: 1100,
      onPhase: setPhase,
    });
    pressRef.current = network.press;
    return network.destroy;
  }, []);

  const activeService = SERVICES.find((s) => s.slug === active);
  const activeCluster = active ? clusterOf(active)?.id : null;

  // Stagger the node pop-in: clusters first, then services in reading order.
  const popDelay = (i: number) => `${0.35 + i * 0.045}s`;

  return (
    <div className="relative">
      <svg
        viewBox="0 0 640 610"
        ref={svgRef}
        className={`draw-in net-map is-${phase} h-auto w-full overflow-visible`}
        role="group"
        aria-label="Map of NerdsTech services"
        onMouseLeave={() => setActive(null)}
      >
        <defs>
          <linearGradient id="net-current" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="590" y2="0">
            <stop offset="0" stopColor="var(--color-signal)" />
            <stop offset="1" stopColor="var(--color-steel)" />
          </linearGradient>
        </defs>

        {EDGES.map((e, i) => {
          const on = active !== null && (e.slugs?.includes(active) || (e.cluster !== undefined && e.cluster === activeCluster));
          return (
            <line
              key={i}
              data-edge
              x1={NODES[e.a].x}
              y1={NODES[e.a].y}
              x2={NODES[e.b].x}
              y2={NODES[e.b].y}
              pathLength={e.dashed ? undefined : 1}
              className={`edge ${e.dashed ? "edge-x" : ""} ${on ? "is-on" : ""}`}
            />
          );
        })}
        {Array.from({ length: PULSES }, (_, i) => (
          <circle key={i} data-pulse className="nf-pulse" style={{ opacity: 0 }} aria-hidden="true" />
        ))}

        {/* the visitor: where the loose cable belongs */}
        <g data-node={nodeIndex("you")} aria-hidden="true">
          <circle cx={YOU.x} cy={YOU.y} className="nf-socket" />
          <text x={YOU.x + 26} y={YOU.y + 7} className="net-you font-bold">
            You
          </text>
        </g>

        {/* cluster nodes */}
        {CLUSTERS.map((c, ci) => {
          const p = CLUSTER_PTS[c.id];
          const on = activeCluster === c.id;
          return (
            <g key={`cn-${c.id}`} data-node={nodeIndex(c.id)}>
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
            <g key={s.slug} data-node={nodeIndex(s.slug)}>
            <Link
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
            </g>
          );
        })}

        <path data-cable d={`M${HUB.x} ${HUB.y}L${YOU.x} ${YOU.y}`} className="nf-cable" aria-hidden="true" />

        {/* the team, at the centre */}
        <g data-node={0}>
          <g className="node" style={{ animationDelay: "0s" }}>
            <circle cx={HUB.x} cy={HUB.y} r={46} fill="var(--color-ink)" />
            <image href="/brand/mark-dark.png" x={HUB.x - 24} y={HUB.y - 25} width={48} height={50} />
          </g>
        </g>

        {Array.from({ length: SPARKS }, (_, i) => (
          <circle key={i} data-spark r={3} className="nf-spark" style={{ opacity: 0 }} aria-hidden="true" />
        ))}
        <g
          data-plug
          transform={`translate(${YOU.x} ${YOU.y})`}
          className="nf-plug"
          role="button"
          tabIndex={loose ? 0 : -1}
          aria-hidden={loose ? undefined : true}
          aria-label="Plug yourself into the team"
          onClick={() => pressRef.current()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pressRef.current();
            }
          }}
        >
          <circle className="nf-plug-hit" />
          <circle className="nf-plug-ring" />
          <circle className="nf-plug-core" />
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
            {phase === "connected"
              ? "You’re plugged in. One team in the middle, and all twelve services within reach."
              : "Twelve services, one team in the middle. Point at any node to see what it does, or plug the loose cable into “You” to join."}
          </p>
        )}
      </div>
    </div>
  );
}
