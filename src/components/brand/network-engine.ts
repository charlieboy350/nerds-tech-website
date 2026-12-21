/**
 * The living network behind the 404 page and the homepage map: springy nodes
 * that move away from the cursor, light running along the edges, and one
 * cable that pops out and can be dragged (or pressed) back into its socket.
 *
 * It drives an SVG that React has already rendered, found by data attributes:
 * data-node="index" (a circle, or a group that is moved as a whole), data-edge
 * (lines, in the order of `edges`), data-pulse, data-spark, data-cable and
 * data-plug. Positions go straight to the DOM; React only hears about phases.
 *
 * Nodes with a depth (z) turn the drawing into a 3D scene around the anchor:
 * it sways, follows the cursor and can be dragged round. Seen from the front
 * it matches the flat drawing exactly, so the server-rendered SVG unfolds into
 * depth without a jump.
 */

export type Phase = "wiring" | "loose" | "connected";

export interface NetworkNode {
  x: number;
  y: number;
  /** Distance towards the viewer. */
  z?: number;
  /** Off-canvas ends of a line: they never move and carry no light. */
  hidden?: boolean;
  /** Only has power while the cable is plugged in. */
  loose?: boolean;
}

export interface NetworkEdge {
  a: number;
  b: number;
  loose?: boolean;
}

type Pt = { x: number; y: number };
export type Point3 = { x: number; y: number; z: number };

interface NetworkOptions {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  /** Index of the node the cable is fixed to. */
  anchor: number;
  /** Index of the node the cable plugs into. */
  socket: number;
  /** Cable length, in drawing units. */
  cable: number;
  /** How hard the cursor pushes nodes away. */
  push: number;
  /** Makes the scene 3D. Points of the surrounding globe, relative to the anchor, one per data-shell circle. */
  shell?: Point3[];
  onPhase: (phase: Phase) => void;
}

const SEGMENTS = 12;
const SNAP = 46;
const REACH = 120;
/** Distance from the viewer to the middle of a 3D scene. */
const FOCAL = 1100;

/** How many pulse and spark circles the drawings render. */
export const PULSES = 7;
export const SPARKS = 10;

export function runNetwork(
  svg: SVGSVGElement,
  { nodes, edges, anchor, socket, cable, push, shell, onPhase }: NetworkOptions
): { press: () => void; destroy: () => void } {
  const link = cable / SEGMENTS;
  /** Edges touching each node, for the pulses to walk along. */
  const neighbours = nodes.map((_, n) =>
    edges.flatMap((e) => {
      if (e.a !== n && e.b !== n) return [];
      const to = e.a === n ? e.b : e.a;
      return nodes[to].hidden ? [] : [{ to, loose: e.loose }];
    })
  );
  const starts = nodes.flatMap((n, i) => (n.hidden || n.loose || neighbours[i].length === 0 ? [] : [i]));

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = <T extends SVGElement>(sel: string) => Array.from(svg.querySelectorAll<T>(sel));
  const nodeEls = all<SVGGraphicsElement>("[data-node]");
  const edgeEls = all<SVGLineElement>("[data-edge]");
  const pulseEls = all<SVGCircleElement>("[data-pulse]");
  const sparkEls = all<SVGCircleElement>("[data-spark]");
  const cableEl = svg.querySelector<SVGPathElement>("[data-cable]")!;
  const plugEl = svg.querySelector<SVGGElement>("[data-plug]")!;

  const shellEls = all<SVGCircleElement>("[data-shell]");

  const pts = nodes.map((n) => ({ x: n.x, y: n.y, vx: 0, vy: 0 }));
  /** Where each node rests on screen, and how large it looks there. */
  const homes = nodes.map((n) => ({ x: n.x, y: n.y, scale: 1 }));
  const camera = { yaw: 0, pitch: 0, depth: 0, sway: 0, turnX: 0, turnY: 0 };
  let orbit: { id: number; x: number; y: number } | null = null;
  const from = nodes[anchor];
  const to = nodes[socket];
  const rope = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
    const t = i / SEGMENTS;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    return { x, y, px: x, py: y };
  });
  const sparks = sparkEls.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }));
  const pulses = pulseEls.map((_, i) => ({ from: 0, to: 0, t: 1, wait: i * 0.35, speed: 1, onCable: false }));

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
    onPhase(next);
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

  const project = (x: number, y: number, z: number) => {
    const sinYaw = Math.sin(camera.yaw);
    const cosYaw = Math.cos(camera.yaw);
    const sinPitch = Math.sin(camera.pitch);
    const cosPitch = Math.cos(camera.pitch);
    const x1 = x * cosYaw + z * sinYaw;
    const z1 = z * cosYaw - x * sinYaw;
    const y1 = y * cosPitch - z1 * sinPitch;
    const scale = FOCAL / (FOCAL - (y * sinPitch + z1 * cosPitch));
    return { x: from.x + x1 * scale, y: from.y + y1 * scale, scale };
  };

  /** Moves every resting place to match the camera; nodes ride along. */
  const placeHomes = () => {
    nodes.forEach((n, i) => {
      const z = (n.z ?? 0) * camera.depth;
      // Undo the perspective of the front view, so that view is the flat drawing.
      const flat = (FOCAL - z) / FOCAL;
      const next = project((n.x - from.x) * flat, (n.y - from.y) * flat, z);
      pts[i].x += next.x - homes[i].x;
      pts[i].y += next.y - homes[i].y;
      homes[i] = next;
    });
  };

  const stepCamera = (dt: number) => {
    if (!shell) return;
    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    camera.depth += (1 - camera.depth) * ease(1.6);
    const overMap = pointer !== null && Math.abs(pointer.x - from.x) < 340 && Math.abs(pointer.y - from.y) < 320;
    // Hold still while someone is aiming at a node or the plug.
    if (!overMap && !drag && !orbit && !reaching) camera.sway += dt;
    if (!orbit) {
      camera.turnX += (0 - camera.turnX) * ease(1.2);
      camera.turnY += (0 - camera.turnY) * ease(1.2);
    }
    const lookX = pointer && !drag ? Math.max(-1, Math.min(1, (pointer.x - from.x) / 700)) : 0;
    const lookY = pointer && !drag ? Math.max(-1, Math.min(1, (pointer.y - from.y) / 500)) : 0;
    const yaw = Math.sin(camera.sway * 0.5) * 0.32 + lookX * 0.28 + camera.turnX;
    const pitch = Math.sin(camera.sway * 0.37 + 1) * 0.12 - lookY * 0.16 + camera.turnY;
    const follow = ease(orbit ? 18 : 3.5);
    camera.yaw += (yaw - camera.yaw) * follow;
    camera.pitch += (pitch - camera.pitch) * follow;
    placeHomes();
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
      jolt(pts[socket].x, pts[socket].y, 230);
      spark(end.x, end.y, SPARKS);
    }
    nextFlicker = clock + 2.6;
    enter("loose");
  };

  const plugIn = () => {
    reaching = false;
    drag = null;
    if (!reduced) {
      jolt(pts[socket].x, pts[socket].y, 420);
      spark(pts[socket].x, pts[socket].y, SPARKS);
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
        ? pts[socket]
        : drag?.moved && pointer
          ? pointer
          : null;
    if (reaching) {
      end.x += (pts[socket].x - end.x) * 0.16;
      end.y += (pts[socket].y - end.y) * 0.16;
    }
    for (let pass = 0; pass < 14; pass++) {
      rope[0].x = pts[anchor].x;
      rope[0].y = pts[anchor].y;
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
        if (d <= link) continue; // a cable goes slack, it never pushes
        const k = (d - link) / d;
        const wa = i === 0 ? 0 : held && i + 1 === SEGMENTS ? 1 : 0.5;
        a.x += dx * k * wa;
        a.y += dy * k * wa;
        b.x -= dx * k * (1 - wa);
        b.y -= dy * k * (1 - wa);
      }
    }
    if (state === "loose" && (reaching || drag?.moved)) {
      if (Math.hypot(end.x - pts[socket].x, end.y - pts[socket].y) < (reaching ? 9 : SNAP)) plugIn();
    }
  };

  const stepNodes = (dt: number) => {
    pts.forEach((p, i) => {
      if (nodes[i].hidden) return;
      const home = homes[i];
      let fx = (home.x - p.x) * 120;
      let fy = (home.y - p.y) * 120;
      if (pointer && !drag) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < REACH) {
          const f = (1 - d / REACH) * push;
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
        const options = neighbours[p.to].filter((s) => s.to !== cameFrom && (connected || !s.loose));
        p.onCable = false;
        if (p.from === p.to || options.length === 0) {
          if (connected && i % 2 === 0) {
            // Send every other light down the cable into the reconnected part.
            Object.assign(p, { from: anchor, to: socket, t: 0, onCable: true, speed: 170 / cable });
          } else {
            p.from = p.to = starts[Math.floor(Math.random() * starts.length)];
          }
        }
        if (!p.onCable) {
          const steps = neighbours[p.to].filter((s) => s.to !== p.from && (connected || !s.loose));
          const step = steps[Math.floor(Math.random() * steps.length)];
          if (!step) return;
          p.from = p.to;
          p.to = step.to;
          p.t = 0;
          p.speed = 170 / Math.max(40, Math.hypot(nodes[p.to].x - nodes[p.from].x, nodes[p.to].y - nodes[p.from].y));
        }
      }
      p.t = Math.min(1, p.t + dt * p.speed);
      let a: Pt = pts[p.from];
      let b: Pt = pts[p.to];
      let t = p.t;
      if (p.onCable) {
        const along = p.t * SEGMENTS;
        const k = Math.min(SEGMENTS - 1, Math.floor(along));
        a = rope[k];
        b = rope[k + 1];
        t = along - k;
      }
      el.setAttribute("cx", (a.x + (b.x - a.x) * t).toFixed(1));
      el.setAttribute("cy", (a.y + (b.y - a.y) * t).toFixed(1));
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
      if (el instanceof SVGCircleElement) {
        el.setAttribute("cx", p.x.toFixed(1));
        el.setAttribute("cy", p.y.toFixed(1));
      } else {
        const home = nodes[Number(el.dataset.node)];
        const { scale } = homes[Number(el.dataset.node)];
        el.setAttribute(
          "transform",
          `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${scale.toFixed(3)}) translate(${-home.x} ${-home.y})`
        );
        // Far nodes fade slightly into the paper; labels must stay readable.
        if (shell) el.style.opacity = Math.max(0.7, Math.min(1, 1 + (scale - 1) * 1.5)).toFixed(2);
      }
    });
    edgeEls.forEach((el, i) => {
      const a = pts[edges[i].a];
      const b = pts[edges[i].b];
      el.setAttribute("x1", a.x.toFixed(1));
      el.setAttribute("y1", a.y.toFixed(1));
      el.setAttribute("x2", b.x.toFixed(1));
      el.setAttribute("y2", b.y.toFixed(1));
      if (!shell) return;
      const scale = (homes[edges[i].a].scale + homes[edges[i].b].scale) / 2;
      el.style.setProperty("--near", scale.toFixed(3));
      el.style.opacity = Math.max(0.45, Math.min(1, 1 + (scale - 1) * 2.4)).toFixed(2);
    });
    shell?.forEach((s, i) => {
      const p = project(s.x * camera.depth, s.y * camera.depth, s.z * camera.depth);
      const el = shellEls[i];
      el.setAttribute("cx", p.x.toFixed(1));
      el.setAttribute("cy", p.y.toFixed(1));
      el.setAttribute("r", (1.9 * p.scale ** 2).toFixed(2));
      el.style.opacity = (camera.depth * Math.max(0.12, Math.min(0.75, 0.38 + (p.scale - 1) * 1.3))).toFixed(2);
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
    stepCamera(dt);
    while (owed >= STEP) {
      stepNodes(STEP);
      if (state !== "wiring") stepRope(STEP);
      else {
        // The cable stays taut until it is pulled out.
        rope.forEach((p, i) => {
          const t = i / SEGMENTS;
          p.x = p.px = pts[anchor].x + (pts[socket].x - pts[anchor].x) * t;
          p.y = p.py = pts[anchor].y + (pts[socket].y - pts[anchor].y) * t;
        });
      }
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
    if (orbit) {
      if (e.pointerId !== orbit.id) return;
      camera.turnX = Math.max(-0.7, Math.min(0.7, camera.turnX + (e.clientX - orbit.x) * 0.006));
      camera.turnY = Math.max(-0.4, Math.min(0.4, camera.turnY - (e.clientY - orbit.y) * 0.004));
      orbit.x = e.clientX;
      orbit.y = e.clientY;
      return;
    }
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
  /** Dragging anywhere but a link or the plug turns the scene. */
  const onTurnStart = (e: PointerEvent) => {
    if (!shell || reduced || e.button !== 0 || (e.target as Element).closest("a, [data-plug]")) return;
    orbit = { id: e.pointerId, x: e.clientX, y: e.clientY };
    pointer = null;
    svg.setPointerCapture(e.pointerId);
  };
  const onTurnEnd = (e: PointerEvent) => {
    if (orbit?.id === e.pointerId) orbit = null;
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
  const press = () => {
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
      if (shell) {
        Object.assign(camera, { depth: 1, yaw: -0.26, pitch: 0.1 });
        placeHomes();
      }
      pull();
      settle();
    });
  }

  const host = svg.closest("section") ?? svg;
  host.addEventListener("pointermove", onMove as EventListener);
  host.addEventListener("pointerleave", onLeave);
  svg.addEventListener("pointerdown", onTurnStart);
  svg.addEventListener("pointerup", onTurnEnd);
  svg.addEventListener("pointercancel", onTurnEnd);
  plugEl.addEventListener("pointerdown", clearIgnored);
  plugEl.addEventListener("pointerdown", onDown);
  plugEl.addEventListener("pointerup", onUp);
  plugEl.addEventListener("pointercancel", onUp);
  document.addEventListener("visibilitychange", run);
  const destroy = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    host.removeEventListener("pointermove", onMove as EventListener);
    host.removeEventListener("pointerleave", onLeave);
    svg.removeEventListener("pointerdown", onTurnStart);
    svg.removeEventListener("pointerup", onTurnEnd);
    svg.removeEventListener("pointercancel", onTurnEnd);
    plugEl.removeEventListener("pointerdown", clearIgnored);
    plugEl.removeEventListener("pointerdown", onDown);
    plugEl.removeEventListener("pointerup", onUp);
    plugEl.removeEventListener("pointercancel", onUp);
    document.removeEventListener("visibilitychange", run);
  };
  return { press, destroy };
}
