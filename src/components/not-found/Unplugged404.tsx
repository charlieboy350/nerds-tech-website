"use client";

import { useEffect, useRef, useState } from "react";
import { ANCHOR, EDGES, NODES, SOCKET, VIEW, type Group } from "./lattice";

/**
 * The 404 as a network with its last link pulled out. The drawing wires
 * itself up, the cable to the final 4 pops loose, and that digit goes dark.
 * Visitors can drag the plug (or press it) to connect it again.
 *
 * Positions are written straight to the SVG from one animation loop, so
 * React only re-renders when the cable connects or disconnects.
 */

type Phase = "wiring" | "loose" | "connected";

const SEGMENTS = 12;
const CABLE = 176;
const LINK = CABLE / SEGMENTS;
const SNAP = 46;
const REACH = 120;
const SPARKS = 10;
const PULSES = 7;

const anchor = NODES[ANCHOR];
const socket = NODES[SOCKET];
const isLive = (group: Group, connected: boolean) => connected || (group !== "last" && group !== "out");

/** Edges touching each node, for the pulses to walk along. */
const NEIGHBOURS = NODES.map((_, n) =>
  EDGES.flatMap((e) => (e.a === n ? [{ to: e.b, group: e.group }] : e.b === n ? [{ to: e.a, group: e.group }] : [])).filter(
    (s) => !NODES[s.to].hidden
  )
);
const LIVE_STARTS = NODES.flatMap((n, i) => (n.group === "first" || n.group === "zero" ? [i] : []));

const drawDelay = (x: number) => `${(Math.max(0, x) / VIEW.width) * 0.9}s`;
const straightCable = `M${anchor.x} ${anchor.y}L${socket.x} ${socket.y}`;

export default function Unplugged404() {
  const [phase, setPhase] = useState<Phase>("wiring");
  const [plugged, setPlugged] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const pressRef = useRef<() => void>(() => {});

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = <T extends SVGElement>(sel: string) => Array.from(svg.querySelectorAll<T>(sel));
    const nodeEls = all<SVGCircleElement>("[data-node]");
    const edgeEls = all<SVGLineElement>("[data-edge]");
    const pulseEls = all<SVGCircleElement>("[data-pulse]");
    const sparkEls = all<SVGCircleElement>("[data-spark]");
    const cableEl = svg.querySelector<SVGPathElement>("[data-cable]")!;
    const plugEl = svg.querySelector<SVGGElement>("[data-plug]")!;

    const pts = NODES.map((n) => ({ x: n.x, y: n.y, vx: 0, vy: 0 }));
    const rope = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
      const t = i / SEGMENTS;
      const x = anchor.x + (socket.x - anchor.x) * t;
      const y = anchor.y + (socket.y - anchor.y) * t;
      return { x, y, px: x, py: y };
    });
    const sparks = sparkEls.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }));
    const pulses = pulseEls.map((_, i) => ({ from: 0, to: 0, t: 1, wait: i * 0.35, speed: 1 }));

    let state: Phase = "wiring";
    let clock = 0;
    let last = 0;
    let frame = 0;
    let running = false;
    let visible = false;
    let nextFlicker = 3;
    let pointer: { x: number; y: number } | null = null;
    let drag: { id: number; x: number; y: number; moved: boolean } | null = null;
    let reaching = false;

    const enter = (next: Phase) => {
      state = next;
      setPhase(next);
    };

    const toDrawing = (e: PointerEvent) => {
      const m = svg.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      return new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    };

    const spark = (x: number, y: number, count: number) => {
      if (reduced) return;
      let left = count;
      for (const s of sparks) {
        if (left === 0) break;
        if (s.life > 0) continue;
        const angle = Math.random() * Math.PI * 2;
        const speed = 90 + Math.random() * 190;
        Object.assign(s, { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 70, life: 1 });
        left--;
      }
    };

    /** Shoves the lattice outwards from a point, like a jolt. */
    const jolt = (x: number, y: number, force: number) => {
      pts.forEach((p) => {
        const dx = p.x - x;
        const dy = p.y - y;
        const d = Math.hypot(dx, dy) || 1;
        const f = force * Math.exp(-d / 170);
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      });
    };

    const pull = () => {
      const end = rope[SEGMENTS];
      if (!reduced) {
        end.px = end.x + 7;
        end.py = end.y + 5;
        jolt(pts[SOCKET].x, pts[SOCKET].y, 230);
        spark(end.x, end.y, SPARKS);
      }
      nextFlicker = clock + 2.6;
      enter("loose");
    };

    const plugIn = () => {
      reaching = false;
      drag = null;
      setPlugged(true);
      if (!reduced) {
        jolt(pts[SOCKET].x, pts[SOCKET].y, 420);
        spark(pts[SOCKET].x, pts[SOCKET].y, SPARKS);
      }
      enter("connected");
    };

    const stepRope = (dt: number) => {
      const end = rope[SEGMENTS];
      const gravity = 1500 * dt * dt;
      rope.forEach((p, i) => {
        if (i === 0) return;
        const vx = (p.x - p.px) * 0.985;
        const vy = (p.y - p.py) * 0.985;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + gravity;
      });
      const held =
        state === "connected" || state === "wiring"
          ? pts[SOCKET]
          : drag?.moved && pointer
            ? pointer
            : null;
      if (reaching) {
        end.x += (pts[SOCKET].x - end.x) * 0.16;
        end.y += (pts[SOCKET].y - end.y) * 0.16;
      }
      for (let pass = 0; pass < 14; pass++) {
        rope[0].x = pts[ANCHOR].x;
        rope[0].y = pts[ANCHOR].y;
        if (held) {
          end.x = held.x;
          end.y = held.y;
        }
        for (let i = 0; i < SEGMENTS; i++) {
          const a = rope[i];
          const b = rope[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          if (d <= LINK) continue; // a cable goes slack, it never pushes
          const k = (d - LINK) / d;
          const wa = i === 0 ? 0 : held && i + 1 === SEGMENTS ? 1 : 0.5;
          a.x += dx * k * wa;
          a.y += dy * k * wa;
          b.x -= dx * k * (1 - wa);
          b.y -= dy * k * (1 - wa);
        }
      }
      if (state === "loose" && (reaching || drag?.moved)) {
        if (Math.hypot(end.x - pts[SOCKET].x, end.y - pts[SOCKET].y) < (reaching ? 9 : SNAP)) plugIn();
      }
    };

    const stepNodes = (dt: number) => {
      pts.forEach((p, i) => {
        const home = NODES[i];
        if (home.hidden) return;
        let fx = (home.x - p.x) * 120;
        let fy = (home.y - p.y) * 120;
        if (pointer && !drag) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < REACH) {
            const f = (1 - d / REACH) * 2600;
            fx += (dx / d) * f;
            fy += (dy / d) * f;
          }
        }
        const damp = Math.exp(-7 * dt);
        p.vx = (p.vx + fx * dt) * damp;
        p.vy = (p.vy + fy * dt) * damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      });
    };

    const stepPulses = (dt: number) => {
      const connected = state === "connected";
      pulses.forEach((p, i) => {
        const el = pulseEls[i];
        if (state === "wiring" || p.wait > 0) {
          if (state !== "wiring") p.wait -= dt;
          el.style.opacity = "0";
          return;
        }
        if (p.t >= 1) {
          const cameFrom = p.from;
          const options = NEIGHBOURS[p.to].filter((s) => s.to !== cameFrom && isLive(s.group, connected));
          if (p.from === p.to || options.length === 0) {
            const start = connected && i % 2 === 0 ? SOCKET : LIVE_STARTS[Math.floor(Math.random() * LIVE_STARTS.length)];
            p.from = p.to = start;
          }
          const steps = NEIGHBOURS[p.to].filter((s) => s.to !== p.from && isLive(s.group, connected));
          const step = steps[Math.floor(Math.random() * steps.length)];
          if (!step) return;
          p.from = p.to;
          p.to = step.to;
          p.t = 0;
          p.speed = 170 / Math.max(40, Math.hypot(NODES[p.to].x - NODES[p.from].x, NODES[p.to].y - NODES[p.from].y));
        }
        p.t = Math.min(1, p.t + dt * p.speed);
        const a = pts[p.from];
        const b = pts[p.to];
        el.setAttribute("cx", (a.x + (b.x - a.x) * p.t).toFixed(1));
        el.setAttribute("cy", (a.y + (b.y - a.y) * p.t).toFixed(1));
        el.style.opacity = "1";
      });
    };

    const stepSparks = (dt: number) => {
      sparks.forEach((s, i) => {
        if (s.life <= 0) return;
        s.life -= dt * 2.1;
        s.vy += 620 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const el = sparkEls[i];
        el.setAttribute("cx", s.x.toFixed(1));
        el.setAttribute("cy", s.y.toFixed(1));
        el.style.opacity = String(Math.max(0, s.life));
      });
    };

    const draw = () => {
      nodeEls.forEach((el) => {
        const p = pts[Number(el.dataset.node)];
        el.setAttribute("cx", p.x.toFixed(1));
        el.setAttribute("cy", p.y.toFixed(1));
      });
      edgeEls.forEach((el, i) => {
        const a = pts[EDGES[i].a];
        const b = pts[EDGES[i].b];
        el.setAttribute("x1", a.x.toFixed(1));
        el.setAttribute("y1", a.y.toFixed(1));
        el.setAttribute("x2", b.x.toFixed(1));
        el.setAttribute("y2", b.y.toFixed(1));
      });
      let d = `M${rope[0].x.toFixed(1)} ${rope[0].y.toFixed(1)}`;
      for (let i = 1; i < SEGMENTS; i++) {
        const mx = (rope[i].x + rope[i + 1].x) / 2;
        const my = (rope[i].y + rope[i + 1].y) / 2;
        d += `Q${rope[i].x.toFixed(1)} ${rope[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const end = rope[SEGMENTS];
      cableEl.setAttribute("d", `${d}L${end.x.toFixed(1)} ${end.y.toFixed(1)}`);
      plugEl.setAttribute("transform", `translate(${end.x.toFixed(1)} ${end.y.toFixed(1)})`);
    };

    const STEP = 1 / 120;
    let owed = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : STEP);
      last = now;
      clock += dt;
      owed += dt;
      if (state === "wiring" && clock > 1.9) pull();
      while (owed >= STEP) {
        stepNodes(STEP);
        // The cable stays taut until it is pulled out.
        if (state !== "wiring") stepRope(STEP);
        owed -= STEP;
      }
      // Now and then the loose end spits a spark and kicks.
      if (state === "loose" && !drag && !reaching && clock > nextFlicker) {
        const end = rope[SEGMENTS];
        end.px += (Math.random() < 0.5 ? -1 : 1) * 2.2;
        spark(end.x, end.y, 4);
        nextFlicker = clock + 2.8 + Math.random() * 2.4;
      }
      stepPulses(dt);
      stepSparks(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const settle = () => {
      for (let i = 0; i < 700; i++) stepRope(STEP);
      draw();
    };

    const run = () => {
      const should = visible && !document.hidden && !reduced;
      if (should === running) return;
      running = should;
      last = 0;
      if (should) frame = requestAnimationFrame(tick);
      else cancelAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (drag && e.pointerId !== drag.id) return;
      if (!drag && e.pointerType === "touch") return;
      pointer = toDrawing(e);
      if (!drag) return;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) drag.moved = true;
      if (reduced && drag.moved) {
        for (let i = 0; i < 4; i++) stepRope(STEP);
        draw();
      }
    };
    const onLeave = () => {
      if (!drag) pointer = null;
    };
    const onDown = (e: PointerEvent) => {
      if (state !== "loose" || e.button !== 0) return;
      reaching = false;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
      pointer = toDrawing(e);
      plugEl.setPointerCapture(e.pointerId);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dropped = drag.moved;
      drag = null;
      if (e.pointerType === "touch") pointer = null;
      if (reduced && dropped) settle();
      // A drag also ends in a click; only a plain press should plug itself in.
      if (dropped) ignoreClick = true;
    };
    let ignoreClick = false;
    pressRef.current = () => {
      if (ignoreClick) {
        ignoreClick = false;
        return;
      }
      if (state !== "loose") return;
      if (reduced) {
        plugIn();
        settle();
      } else reaching = true;
    };
    const clearIgnored = () => {
      ignoreClick = false;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    observer.observe(svg);
    if (reduced) {
      // Skip the show: present the finished picture with the cable hanging.
      frame = requestAnimationFrame(() => {
        pull();
        settle();
      });
    }

    const host = svg.closest("section") ?? svg;
    host.addEventListener("pointermove", onMove as EventListener);
    host.addEventListener("pointerleave", onLeave);
    plugEl.addEventListener("pointerdown", clearIgnored);
    plugEl.addEventListener("pointerdown", onDown);
    plugEl.addEventListener("pointerup", onUp);
    plugEl.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onMove as EventListener);
      host.removeEventListener("pointerleave", onLeave);
      plugEl.removeEventListener("pointerdown", clearIgnored);
      plugEl.removeEventListener("pointerdown", onDown);
      plugEl.removeEventListener("pointerup", onUp);
      plugEl.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", run);
    };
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
              className={`nf-edge ${isLive(e.group, connected) ? "is-live" : ""}`}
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
                className={`nf-node ${isLive(n.group, connected) ? "is-live" : ""}`}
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
        {plugged ? "Plugged in. The 404 lights up." : ""}
      </p>
    </div>
  );
}
