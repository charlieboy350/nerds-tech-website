/**
 * "404" drawn the way the logo's N is drawn: nodes joined by edges.
 * All coordinates are in the drawing's own 1000 x 440 space.
 */

import type { NetworkEdge, NetworkNode } from "@/components/brand/network-engine";

interface LatticeNode extends NetworkNode {
  id: string;
}

export const VIEW = { width: 1000, height: 440 };

const TOP = 30;

const FOUR: Record<string, [number, number]> = {
  A: [140, 0], B: [222, 0], C: [222, 118], D: [222, 208], E: [222, 286], F: [222, 366],
  G: [140, 366], H: [140, 286], I: [70, 286], J: [0, 286], K: [0, 206], L: [48, 134],
  M: [96, 64], N: [140, 208], O: [84, 208], P: [140, 122], Q: [280, 208], R: [280, 286],
};

const FOUR_EDGES =
  "AB BC CD DQ QR RE EF FG GH HI IJ JK KL LM MA NO OP PN AP BP CP CN DN DE NH NE HE HF DR OI OJ OK OL LP MP ON IN";

const nodes: LatticeNode[] = [];
const edges: NetworkEdge[] = [];
const at = new Map<string, number>();

function addNode(id: string, x: number, y: number, loose = false, hidden = false) {
  at.set(id, nodes.length);
  nodes.push({ id, x, y, loose, hidden });
}

function addEdge(a: string, b: string, loose = false) {
  edges.push({ a: at.get(a)!, b: at.get(b)!, loose });
}

function addFour(prefix: string, x0: number, loose = false) {
  for (const [k, [x, y]] of Object.entries(FOUR)) addNode(prefix + k, x0 + x, TOP + y, loose);
  for (const pair of FOUR_EDGES.split(" ")) {
    if (pair[0] !== pair[1]) addEdge(prefix + pair[0], prefix + pair[1], loose);
  }
}

// The cable arrives from the left edge of the screen and leaves on the right.
addNode("in", -1600, TOP + 246, false, true);
addFour("a", 40);

const ZERO = { x: 497, y: TOP + 183 };
const RING = 10;
for (let i = 0; i < RING; i++) {
  const t = (i / RING) * Math.PI * 2;
  // Rounded to keep server and browser markup identical.
  addNode(`o${i}`, Math.round(ZERO.x + 127 * Math.cos(t)), Math.round(ZERO.y + 186 * Math.sin(t)));
  addNode(`i${i}`, Math.round(ZERO.x + 55 * Math.cos(t + 0.31)), Math.round(ZERO.y + 108 * Math.sin(t + 0.31)));
}
for (let i = 0; i < RING; i++) {
  const n = (i + 1) % RING;
  addEdge(`o${i}`, `o${n}`);
  addEdge(`i${i}`, `i${n}`);
  addEdge(`o${i}`, `i${i}`);
  addEdge(`o${n}`, `i${i}`);
}

addFour("b", 716, true);
addNode("end", 2600, TOP + 246, true, true);

addEdge("in", "aJ");
addEdge("aQ", "o5");
addEdge("bR", "end", true);

export const NODES = nodes;
export const EDGES = edges;

/** Where the loose cable is fixed, and the node it should be plugged into. */
export const ANCHOR = at.get("o0")!;
export const SOCKET = at.get("bK")!;
