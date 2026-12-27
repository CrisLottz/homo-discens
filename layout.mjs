// Places the skills around the body and writes src/layout.js. Run it after adding or removing a skill:
//   node layout.mjs
// 1. A staggered grid of free slots at both sides of the body.
// 2. Each region takes the slots closest to its own area.
// 3. Inside a region, basic skills go near the body and connected skills go near each other.
// 4. A tree hangs every skill from the region's trunk, avoiding branches that run over another skill.
import { writeFileSync } from "node:fs";
import { load } from "./load.mjs";

const { SKILLS, CONNECTIONS, REGIONS, FIGURES, WORLD, SPAN, TAKEN, footprint, heading } = load();
const DX = 176, DY = 133, TOP = 176, MARGIN = 104, GAP = 118;
const free = (x, y) => !TAKEN.some((t) => x + 60 > t[0] && x - 60 < t[2] && y + 100 > t[1] && y - 44 < t[3]); // not on top of a drawing
const AREA = { // side of the body, centre of the area, and how much its width counts (more = narrower)
  cerebro: [-1, 700, 290, 0.3], oidos: [-1, 1000, 610, 0.3], hombros: [-1, 850, 790, 0.3], brazos: [-1, 850, 1010, 0.3], oficios: [-1, 850, 1280, 0.3], pies: [-1, 1000, 1660, 0.3],
  ojos: [1, 2900, 205, 0.3], boca: [1, 2900, 400, 0.3], pulmones: [1, 2950, 620, 0.3], corazon: [1, 3000, 800, 0.3], estomago: [1, 3000, 1020, 0.3], destreza: [1, 2950, 1230, 0.3], pelvis: [1, 2900, 1420, 0.3], piernas: [1, 2700, 1690, 0.3],
};
let seed = 20261227;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// 1. slots
const slots = [];
for (let r = 0, y = TOP; y < WORLD.h - 120; r++, y += DY) {
  const rows = SPAN.slice(Math.max(0, Math.floor((y - 100) / 50) - 0), Math.ceil((y + 90) / 50));
  const x0 = Math.min(...rows.map((s) => s[0])) - GAP, x1 = Math.max(...rows.map((s) => s[1])) + GAP, off = r % 2 ? DX / 2 : 0;
  for (let x = MARGIN + off; x <= x0; x += DX) if (free(x, y)) slots.push({ side: -1, p: [x, y] });
  for (let x = WORLD.w - MARGIN - off; x >= x1; x -= DX) if (free(x, y)) slots.push({ side: 1, p: [x, y] });
}

// 2. regions
const place = {}, hub = {};
for (const side of [-1, 1]) {
  const own = slots.filter((s) => s.side === side), regions = REGIONS.filter((r) => AREA[r.id][0] === side);
  const want = regions.flatMap((r) => Array(SKILLS.filter((s) => s.region === r.id).length + 1).fill(r.id));
  console.log(side < 0 ? "left" : "right", own.length, "slots for", want.length);
  if (want.length > own.length) throw new Error("Not enough room: enlarge WORLD or make the grid tighter");
  while (want.length < own.length) want.push(null);
  const edge = (p) => (side < 0 ? p[0] : WORLD.w - p[0]);
  const cost = (id, p) => (id ? ((p[0] - AREA[id][1]) * AREA[id][3]) ** 2 + (p[1] - AREA[id][2]) ** 2 : edge(p) * 60);
  for (let moved = true; moved;) {
    moved = false;
    for (let i = 0; i < own.length; i++) for (let j = i + 1; j < own.length; j++) {
      if (want[i] === want[j]) continue;
      if (cost(want[j], own[i].p) + cost(want[i], own[j].p) < cost(want[i], own[i].p) + cost(want[j], own[j].p) - 1e-6) { [want[i], want[j]] = [want[j], want[i]]; moved = true; }
    }
  }
  own.forEach((s, i) => (s.region = want[i]));
}
const inner = (p) => Math.abs(p[0] - WORLD.w / 2);
for (const r of REGIONS) {
  const own = slots.filter((s) => s.region === r.id), a = FIGURES.hombre.anchors[r.id];
  own.sort((s, t) => inner(s.p) + Math.abs(s.p[1] - a[1]) * 0.5 - inner(t.p) - Math.abs(t.p[1] - a[1]) * 0.5);
  hub[r.id] = own.shift().p; // the trunk ends here, with the name of the region on it
  SKILLS.filter((s) => s.region === r.id).forEach((s, i) => (place[s.id] = own[i].p));
}

// 3. order inside each region, by simulated annealing
const near = Object.fromEntries(SKILLS.map((s) => [s.id, []])), regionOf = Object.fromEntries(SKILLS.map((s) => [s.id, s.region]));
for (const { a, b } of CONNECTIONS) { const w = regionOf[a] === regionOf[b] ? 1 : 0.12; near[a].push([b, w]); near[b].push([a, w]); }
const members = Object.fromEntries(REGIONS.map((r) => [r.id, SKILLS.filter((s) => s.region === r.id).map((s) => s.id)]));
const early = {}; for (const ids of Object.values(members)) ids.forEach((id, i) => (early[id] = 1 - i / ids.length));
const energy = (id) => near[id].reduce((t, [o, w]) => t + w * dist(place[id], place[o]), 0) + early[id] * 1.5 * dist(place[id], hub[regionOf[id]]);
const N = 260000;
for (let n = 0; n < N; n++) {
  const ids = members[REGIONS[Math.floor(rnd() * REGIONS.length)].id], a = ids[Math.floor(rnd() * ids.length)], b = ids[Math.floor(rnd() * ids.length)];
  if (a === b) continue;
  const before = energy(a) + energy(b); [place[a], place[b]] = [place[b], place[a]];
  const worse = energy(a) + energy(b) - before, heat = 260 * (1 - n / N) ** 2 + 0.5;
  if (worse > 0 && rnd() > Math.exp(-worse / heat)) [place[a], place[b]] = [place[b], place[a]];
}
// a slow wave and a little noise, so it reads as something that grew and not as a grid
const wave = ([x, y], noise) => [Math.round(x + (rnd() - 0.5) * noise), Math.round(y + 34 * Math.sin(x / 230 + y / 600) + (rnd() - 0.5) * noise)];
for (const id in place) place[id] = wave(place[id], 30);
for (const id in hub) hub[id] = wave(hub[id], 0);

// push apart whatever would touch: each skill takes a circle and its name below, each trunk its title above
const names = Object.fromEntries(SKILLS.map((s) => [s.id, s.name])), boxes = (id) => footprint(names[id], place[id]).boxes;
const titles = [...Object.values(hub).map(heading), ...TAKEN];
const ids = Object.keys(place);
for (let n = 0; n < 400; n++) {
  let touching = 0;
  const push = (a, b, one, two) => { // smallest move that separates two boxes
    const dx = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), dy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
    if (dx <= 0 || dy <= 0) return;
    touching++;
    if (n > 60) place[one][0] += (rnd() - 0.5) * 16; // shake it loose if it is stuck between two
    const axis = dx < dy ? 0 : 1, move = (Math.min(dx, dy) + 1) * 0.5 * Math.sign(a[axis] + a[axis + 2] - b[axis] - b[axis + 2] || 1);
    place[one][axis] += two ? move : move * 2; if (two) place[two][axis] -= move;
  };
  for (let i = 0; i < ids.length; i++) {
    const [px, py] = place[ids[i]];
    for (let j = i + 1; j < ids.length; j++) { if (Math.abs(place[ids[j]][0] - px) > 260 || Math.abs(place[ids[j]][1] - py) > 200) continue; for (const a of boxes(ids[i])) for (const b of boxes(ids[j])) push(a, b, ids[i], ids[j]); }
    for (const t of titles) for (const a of boxes(ids[i])) push(a, t, ids[i]);
    const q = place[ids[i]], m = footprint(names[ids[i]], q); // and stay on the plate
    q[0] = Math.max(m.half + 12, Math.min(WORLD.w - m.half - 12, q[0])); q[1] = Math.max(140, Math.min(WORLD.h - m.bottom - 6, q[1]));
    const rows = SPAN.slice(Math.max(0, Math.floor((q[1] - 90) / 50)), Math.ceil((q[1] + m.bottom - 40) / 50)), left = q[0] < WORLD.w / 2, was = q[0]; // and off the body
    if (left) q[0] = Math.min(q[0], Math.min(...rows.map((s) => s[0])) - m.half - 14); else q[0] = Math.max(q[0], Math.max(...rows.map((s) => s[1])) + m.half + 14);
    if (q[0] !== was) q[1] += (rnd() - 0.35) * 40; // trapped between the body and something else: slide along it
  }
  if (!touching || n === 399) { console.log(`separated in ${n + 1} rounds, ${touching} still touching`); break; }
}
for (const id in place) place[id] = place[id].map(Math.round);

// 4. the tree
const linked = new Set(CONNECTIONS.flatMap(({ a, b }) => [a + b, b + a]));
const toSegment = (p, a, b) => { const l = dist(a, b) ** 2, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l)); return dist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); };
const out = {};
for (const r of REGIONS) {
  const done = [{ id: null, p: hub[r.id], len: 0, depth: 0, kids: 0 }], left = new Set(members[r.id]);
  while (left.size) {
    let best = null;
    for (const from of done) for (const id of left) {
      const p = place[id], d = dist(from.p, p);
      let c = d * (linked.has(from.id + id) ? 0.62 : 1) + from.len * 0.22 + (from.id && from.kids > 2 ? 300 : 0);
      for (const o of members[r.id]) if (o !== id && o !== from.id && toSegment(place[o], from.p, p) < 62) c += 700;
      if (from.id && toSegment(hub[r.id], from.p, p) < 70) c += 700;
      if (!best || c < best.c) best = { c, from, id, d };
    }
    best.from.kids++; left.delete(best.id);
    done.push({ id: best.id, p: place[best.id], len: best.from.len + best.d, depth: best.from.depth + 1, kids: 0 });
    out[best.id] = [...place[best.id], best.from.id, best.from.depth + 1];
  }
}
const row = ([k, v]) => ` ${k}: ${JSON.stringify(v)}`;
writeFileSync(new URL("src/layout.js", import.meta.url), `// Written by layout.mjs. HUBS: end of each trunk. PLACE: x, y, skill it hangs from (null = the trunk), depth.
const HUBS = {\n${Object.entries(hub).map(row).join(",\n")}\n};\nconst PLACE = {\n${Object.entries(out).map(row).join(",\n")}\n};\n`);
