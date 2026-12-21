"use client";

import { useEffect, useRef, useState } from "react";
import { PULSES, SPARKS, runNetwork, type Phase } from "@/components/brand/network-engine";
import { ANCHOR, EDGES, NODES, SOCKET, VIEW } from "./lattice";

/**
 * The 404 as a network with its last link pulled out. The drawing wires
 * itself up, the cable to the final 4 pops loose, and that digit goes dark.
 * Visitors can drag the plug (or press it) to connect it again.
 */

const anchor = NODES[ANCHOR];
const socket = NODES[SOCKET];
const isLive = (item: { loose?: boolean }, connected: boolean) => connected || !item.loose;
const drawDelay = (x: number) => `${(Math.max(0, x) / VIEW.width) * 0.9}s`;
const straightCable = `M${anchor.x} ${anchor.y}L${socket.x} ${socket.y}`;

export default function Unplugged404() {
  const [phase, setPhase] = useState<Phase>("wiring");
  const svgRef = useRef<SVGSVGElement>(null);
  const pressRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!svgRef.current) return;
    const network = runNetwork(svgRef.current, {
      nodes: NODES,
      edges: EDGES,
      anchor: ANCHOR,
      socket: SOCKET,
      cable: 176,
      push: 2600,
      onPhase: setPhase,
    });
    pressRef.current = network.press;
    return network.destroy;
  }, []);

  const connected = phase !== "loose";
  const loose = phase === "loose";

  return (
    <div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        className={`nf-lattice is-${phase} block h-auto w-full overflow-visible`}
        role="group"
        aria-label="404, drawn as a network with its last link unplugged"
      >
        <defs>
          <linearGradient id="nf-current" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={VIEW.width} y2="0">
            <stop offset="0" stopColor="var(--color-signal)" />
            <stop offset="1" stopColor="var(--color-steel)" />
          </linearGradient>
        </defs>

        <g aria-hidden="true">
          {EDGES.map((e, i) => (
            <line
              key={i}
              data-edge
              x1={NODES[e.a].x}
              y1={NODES[e.a].y}
              x2={NODES[e.b].x}
              y2={NODES[e.b].y}
              pathLength={1}
              className={`nf-edge ${isLive(e, connected) ? "is-live" : ""}`}
              style={{ animationDelay: drawDelay(Math.min(NODES[e.a].x, NODES[e.b].x)) }}
            />
          ))}
          {NODES.map((n, i) =>
            n.hidden ? null : (
              <circle
                key={n.id}
                data-node={i}
                cx={n.x}
                cy={n.y}
                className={`nf-node ${isLive(n, connected) ? "is-live" : ""}`}
                style={{ animationDelay: drawDelay(n.x + 60) }}
              />
            )
          )}
          {Array.from({ length: PULSES }, (_, i) => (
            <circle key={i} data-pulse className="nf-pulse" style={{ opacity: 0 }} />
          ))}
          {loose && <circle cx={socket.x} cy={socket.y} className="nf-socket" />}
          <path data-cable d={straightCable} className="nf-cable" />
          {Array.from({ length: SPARKS }, (_, i) => (
            <circle key={i} data-spark r={3.5} className="nf-spark" style={{ opacity: 0 }} />
          ))}
        </g>

        <g
          data-plug
          transform={`translate(${socket.x} ${socket.y})`}
          className="nf-plug"
          role="button"
          tabIndex={loose ? 0 : -1}
          aria-hidden={loose ? undefined : true}
          aria-label="Plug the cable back in"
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
      <p className="sr-only" aria-live="polite">
        {phase === "connected" ? "Plugged in. The 404 lights up." : ""}
      </p>
    </div>
  );
}
