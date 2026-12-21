"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/content";
import { CLUSTERS, SHORT_NAMES, clusterOf } from "@/data/clusters";
import { PULSES, SPARKS, runNetwork, type NetworkNode, type Phase, type Point3 } from "@/components/brand/network-engine";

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

/**
 * How far each node stands in front of (or behind) the team, for the 3D view.
 * Chosen so that labels stay clear of each other as the map sways.
 */
const DEPTH: Record<string, number> = {
  automate: 105,
  build: 110,
  brand: -95,
  grow: 110,
  you: -80,
  "ai-automation": 210,
  "ai-chat-support": 195,
  "ai-codebase-integration": 145,
  "web-design-development": 205,
  "mobile-app-development": -130,
  "logo-design": -170,
  branding: -200,
  "motion-graphics": -110,
  "content-writing": -210,
  seo: 195,
  "aeo-integration": -175,
  "social-media-marketing": -120,
};

/** An even scatter of dots on a globe around the network; it makes the turning visible. */
const SHELL: Point3[] = Array.from({ length: 130 }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 130;
  const ring = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  return { x: 300 * ring * Math.cos(angle), y: 300 * y, z: 300 * ring * Math.sin(angle) };
});

// The same network as data, for the animation. Order matters: nodes are
// looked up by index, and edges are drawn in this order.
const NODE_IDS = ["hub", ...CLUSTERS.map((c) => c.id), ...SERVICES.filter((s) => SERVICE_PTS[s.slug]).map((s) => s.slug), "you"];
const nodeIndex = (id: string) => NODE_IDS.indexOf(id);
const NODES: NetworkNode[] = NODE_IDS.map((id) => {
  if (id === "hub") return HUB;
  if (id === "you") return { ...YOU, z: DEPTH.you, loose: true };
  return { ...(CLUSTER_PTS[id] ?? SERVICE_PTS[id]), z: DEPTH[id] };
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
 * team's loose cable can be plugged into "You". The whole map stands in 3D and
 * can be dragged round.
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
      cable: 190,
      // Gentle, because most of these nodes are links to click.
      push: 1100,
      shell: SHELL,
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
            <stop offset="0" stopColor="var(--color-amber)" />
            <stop offset="1" stopColor="var(--color-steel)" />
          </linearGradient>
          {[
            { id: "net-pearl", from: "#ffffff", to: "#f5c46b" },
            { id: "net-lit", from: "#e3f9f3", to: "#4fbfa6" },
            { id: "net-deep", from: "#8f3247", to: "#33121f" },
          ].map((ball) => (
            <radialGradient key={ball.id} id={ball.id} cx="0.36" cy="0.3" r="0.75">
              <stop offset="0" stopColor={ball.from} />
              <stop offset="1" stopColor={ball.to} />
            </radialGradient>
          ))}
        </defs>

        {SHELL.map((_, i) => (
          <circle key={i} data-shell cx={HUB.x} cy={HUB.y} r={1} fill="var(--color-steel)" style={{ opacity: 0 }} aria-hidden="true" />
        ))}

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
                r={8}
                className="node"
                style={{ animationDelay: popDelay(ci) }}
                fill={on ? "url(#net-lit)" : "url(#net-deep)"}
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
                r={on ? 16 : 12}
                className="node"
                style={{ animationDelay: popDelay(CLUSTERS.length + si), transition: "r 0.15s ease" }}
                fill={on ? "url(#net-lit)" : "url(#net-pearl)"}
                stroke="var(--color-ink)"
                strokeWidth={1.5}
              />
              <text
                x={p.x}
                y={above ? p.y - 20 : p.y + 32}
                textAnchor="middle"
                className={`hidden text-[17px] sm:block ${on ? "font-bold" : "font-medium"}`}
                fill={dim ? "#8f6f76" : "var(--color-ink)"}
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
            <circle cx={HUB.x} cy={HUB.y} r={46} fill="url(#net-deep)" />
            <image href="/brand/mark-dark-coral.png" x={HUB.x - 24} y={HUB.y - 25} width={48} height={50} />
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
              : "Twelve services, one team. Drag to turn it, point at a node to see what it does, or plug the cable into “You”."}
          </p>
        )}
      </div>
    </div>
  );
}
