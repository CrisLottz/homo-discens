// Gives every field its place on the open plane and writes src/plane-map.js. Run it after changing src/fields.js or the
// skills of a branch:
//   node plane-map.mjs
// 1. The ascensions stand on a ring around the plate of the body; a field that needs more room gets a wider piece of it.
// 2. A trunk goes from the frame of the plate to each ascension.
// 3. A written branch: its foundations on the trunk, the boughs of what a case is about and of what you do with it at both
//    sides, and the last bough around the end of the trunk. Names never touch, in any language.
// 4. A field that isn't written yet gets blank places, so the plane shows how much is still to be named. The skills it
//    already has take the first ones, next to the frame they came out of.
import { writeFileSync } from "node:fs";
import { load } from "./load.mjs";

const { FIELDS, BRANCHES, written: isWritten, LEAVES, LANG, fieldTexts, forFigure, random, apart, curve, pointAt, nearest, twoRows } = load();
const O = [1920, 950], RX = 10800, RY = 7400, PLATE = [-40, -40, 3880, 1940], START = (136 / 180) * Math.PI, TAU = Math.PI * 2;
const line = curve, dist = apart;

// ---- 1. the ring
const ring = (a, f = 1) => [O[0] + RX * f * Math.cos(a), O[1] - RY * f * Math.sin(a)];
const steps = []; { let sum = 0, last = ring(0); for (let i = 0; i <= 3600; i++) { const p = ring((i / 3600) * TAU); sum += dist(p, last); last = p; steps.push(sum); } }
const whole = steps[3600], angleAt = (s) => { s = ((s % whole) + whole) % whole; return (steps.findIndex((v) => v >= s) / 3600) * TAU; }, rooms = FIELDS.reduce((t, f) => t + f.room, 0);
let along = steps[Math.round((START / TAU) * 3600)] - (FIELDS[0].room / 2 / rooms) * whole;
const seats = FIELDS.map((f, i) => { const share = (f.room / rooms) * whole, big = isWritten(f.id), c = ring(angleAt(along + share / 2), big ? 1.16 : [0.98, 1.09][i % 2]), w = big ? 860 : 680; along += share; return { c, w, hh: Math.round(w / 0.72) }; });
for (let t = 0; t < 400; t++) for (const p of seats) for (const q of seats) { // room for each figure, its name and its light
  if (p === q) continue; const dx = q.c[0] - p.c[0], dy = q.c[1] - p.c[1], ox = (p.w + q.w) / 2 + 380 - Math.abs(dx), oy = (p.hh + q.hh) / 2 + 620 - Math.abs(dy); if (ox <= 0 || oy <= 0) continue;
  const k = ox < oy ? 0 : 1, m = Math.min(ox, oy) * 0.12 * Math.sign(k ? dy : dx); q.c[k] += m; p.c[k] -= m;
}

// ---- 2. the trunks
const out = {};
FIELDS.forEach((f, i) => {
  const { c: [cx, cy], w, hh } = seats[i], [ex, ey] = f.exit, corner = ex < 0 && ey < 0, side = corner ? [-0.82, -0.57] : ex < 0 ? [-1, 0] : ex > 3840 ? [1, 0] : ey < 0 ? [0, -1] : [0, 1];
  const v = [O[0] - cx, O[1] - cy], cut = Math.min(Math.abs((w / 2 + 26) / v[0]), Math.abs((hh / 2 + 26) / v[1])), end = [cx + v[0] * cut, cy + v[1] * cut], L = dist(f.exit, end), l = Math.hypot(...v);
  const way = isWritten(f.id) ? 0.4 : side[0] ? 0.26 * (0.3 + (0.7 * (1560 - ey)) / 1130) : side[1] > 0 && end[0] > ex ? 0.12 : 0.3, trunk = line([f.exit, [ex + side[0] * L * way, ey + side[1] * L * way], // the ones still to be written turn sooner, so they leave room for the others, and the lowest one first, so none crosses the next
    [end[0] + (v[0] / l) * L * 0.33, end[1] + (v[1] / l) * L * 0.33], end]);
  out[f.id] = { box: [cx - w / 2, cy - hh / 2, w, hh], side, trunk, total: trunk.len.at(-1), above: cy < O[1] && Math.abs(end[1] - (cy + hh / 2)) < 60 };
});

const meet = (a, b, c, d) => { const s = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return s(a, b, c) !== s(a, b, d) && s(c, d, a) !== s(c, d, b); };
const paths = Object.entries(out).map(([id, o]) => [id, Array.from({ length: 61 }, (_, k) => o.trunk.pts[Math.round((k / 60) * (o.trunk.pts.length - 1))])]), knots = [];
paths.forEach(([a, p], i) => paths.slice(i + 1).forEach(([b, q]) => { for (let m = 1; m < p.length; m++) for (let n = 1; n < q.length; n++) if (meet(p[m - 1], p[m], q[n - 1], q[n])) return knots.push(`${a} x ${b}`); }));
console.log(`${knots.length} trunks crossing`, knots.join(", "));

// ---- 3. the written branches
const SIZE = 27, R = 33;
const widest = (s) => Math.max(...Object.keys(LANG).map((code) => { const own = fieldTexts(s.field, code).skills[s.key].name; return Math.max(...["hombre", "mujer"].flatMap((g) => twoRows(forFigure(own, g))).map((t) => t.length)); }));
const box = (n) => [n.x - n.half, n.y - R - 24, n.x + n.half, n.y + R + 14 + SIZE * 3.1]; // the medal with its stars, two lines of name and the level
const PLAN = { // where each bough leaves the trunk, where it ends along it, and how far to its left (+) or right (-)
  leyes: { trunk: ["tronco", 760, 2150], tip: ["institucion", 5250, 7500], boughs: { tradiciones: [1560, 2760, 1300], estado: [1350, 2650, -1800], delito: [2350, 3350, 1480], personas: [2250, 3650, -1840], naciones: [3080, 4080, 1500], empresa: [3150, 4600, -1840], ideas: [3850, 5250, 1780], trabajo: [4080, 5330, -1700], juicio: [4680, 6280, 1960], despacho: [4960, 6330, -1740] } },
  computacion: { trunk: ["tronco", 960, 2150], tip: ["gente", 6850, 9300], boughs: { maquina: [1800, 3050, 1280], pantalla: [2150, 3400, -1360], redes: [2700, 4000, 1650], datos: [2950, 4250, -1560], cosas: [3520, 4820, 1680], inteligencia: [3780, 5130, -1660], calculo: [4300, 5600, 1700], empresa: [4620, 5980, -1720], mundos: [5080, 6430, 1760], taller: [5450, 6800, -1780], muralla: [5900, 7300, 1960], guardia: [6280, 7680, -1960] } },
  demas: { trunk: ["tronco", 900, 2200], tip: ["causa", 7150, 9150], boughs: { tuyos: [1500, 2800, -1500], palabra: [2050, 3200, 1250], extranos: [2700, 3950, -1600], lado: [2950, 4200, 1600], ocasiones: [3700, 5000, -1650], dolor: [3800, 5100, 1680], paz: [4700, 6000, -1700], grupo: [4680, 5980, 1720], cuidado: [5700, 7000, -1700], servicio: [5560, 6860, 1760], estudio: [6440, 7780, 1880] } },
};
for (const f of FIELDS) {
  if (!isWritten(f.id)) continue;
  const me = out[f.id], plan = PLAN[f.id], { trunk } = me, nodes = [], own = (bough) => LEAVES.filter((s) => s.field === f.id && s.bough === bough);
  const seat = (l, bough, from, to, off) => own(bough).forEach((s, i, all) => { const at = from + ((to - from) * i) / Math.max(1, all.length - 1), p = pointAt(l, at), side = i % 2 ? 1 : -1; nodes.push({ id: s.id, bough, x: p.x - p.ty * off * side, y: p.y + p.tx * off * side, half: Math.max(R + 12, widest(s) * 6.9), l, at }); });
  const [first, a0, a1] = plan.trunk, [last, z0, z1] = plan.tip; seat(trunk, first, a0, a1, 190);
  me.boughs = {};
  for (const [id, [s0, s1, off]] of Object.entries(plan.boughs)) {
    const a = pointAt(trunk, s0), b = pointAt(trunk, s1), q = [b.x + b.ty * off, b.y - b.tx * off], L = dist([a.x, a.y], q), g = Math.sign(off);
    const rib = line([[a.x, a.y], [a.x + (a.tx * 0.72 + a.ty * g * 0.7) * L * 0.36, a.y + (a.ty * 0.72 - a.tx * g * 0.7) * L * 0.36], [q[0] - (b.tx * 0.55 + b.ty * g * 0.83) * L * 0.38, q[1] - (b.ty * 0.55 - b.tx * g * 0.83) * L * 0.38], q]);
    me.boughs[id] = rib; seat(rib, id, 470, rib.len.at(-1) - 60, 178);
  }
  seat(trunk, last, z0, Math.min(z1, me.total - 250), 205);
  // Names, medals and boughs must not touch: a few rounds of pushing apart.
  const lines = [trunk, ...Object.values(me.boughs)], all = nodes;
  for (let t = 0; t < 900; t++) {
    let moved = 0;
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
      const a = box(all[i]), b = box(all[j]), ox = Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + 18, oy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + 14; if (ox <= 0 || oy <= 0) continue; moved++;
      const k = ox < oy ? "x" : "y", m = Math.min(ox, oy) * 0.26 * Math.sign(all[j][k] - all[i][k] || 1); all[j][k] += m; all[i][k] -= m;
    }
    for (const n of all) for (const l of lines) { // no bough runs over a medal
      const [gap, s] = nearest(l, [n.x, n.y + 24]), want = l === n.l ? 118 : 150; if (gap >= want) continue; moved++;
      const p = pointAt(l, s), dx = n.x - p.x, dy = n.y + 24 - p.y, e = Math.hypot(dx, dy) || 1; n.x += (dx / e) * (want - gap) * 0.4; n.y += (dy / e) * (want - gap) * 0.4;
    }
    if (!moved) break;
  }
  me.nodes = nodes; // the twig of each skill leaves its bough a little before it
  for (const n of nodes) n.stem = Math.max(0, nearest(n.l, [n.x, n.y])[1] - 105);
}
// The name of each bough: beside it, on a clean place. Every branch has its skills in place by now, so no name lands on a neighbour.
const taken = Object.values(out).flatMap((m) => m.nodes ?? []).map(box), lines = Object.values(out).flatMap((m) => [m.trunk, ...Object.values(m.boughs ?? {})]);
for (const f of FIELDS) {
  if (!isWritten(f.id)) continue;
  const branch = BRANCHES[f.id], me = out[f.id], { trunk, nodes } = me, { trunk: [first, a0, a1], tip: [, z0, z1] } = PLAN[f.id]; me.names = {};
  const wide = (id) => Math.max(...Object.keys(LANG).map((code) => branch[code].boughs[id][0].length)) * 38 + 40, touch = (a, b) => Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1]);
  for (const id of Object.keys(branch.boughs)) {
    const rib = me.boughs[id], goal = rib ? pointAt(rib, 1e9) : pointAt(trunk, id === first ? (a0 + a1) / 2 : (z0 + z1) / 2), aim = rib ? [goal.x + goal.tx * 150, goal.y + goal.ty * 150] : [goal.x, goal.y], w = wide(id) / 2; let best = null;
    for (let i = -60; i <= 60; i++) for (let j = -60; j <= 60; j++) {
      const x = aim[0] + i * 26, y = aim[1] + j * 26, cost = Math.hypot(x - aim[0], (y - aim[1]) * 1.2); if (best && cost >= best.cost) continue; const b = [x - w, y - 82, x + w, y + 26];
      if (taken.some((t) => touch(t, b)) || lines.some((l) => l.pts.some(([p, q]) => p > b[0] - 24 && p < b[2] + 24 && q > b[1] - 24 && q < b[3] + 24)) || touch(b, [me.box[0] - 40, me.box[1] - 200, me.box[0] + me.box[2] + 40, me.box[1] + me.box[3] + 260])) continue;
      best = { cost, p: [x, y], b };
    }
    me.names[id] = best.p; taken.push([best.b[0] - w * 0.75, best.b[1] - 90, best.b[2] + w * 0.75, best.b[3] + 60]); /* from afar the names are drawn larger */ if (best.cost > 700) console.log("far name:", id, Math.round(best.cost));
  }
  let hits = 0; for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const a = box(nodes[i]), b = box(nodes[j]); if (Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1])) { hits++; console.log("touch:", nodes[i].id, nodes[j].id); } }
  console.log(`${f.id}: ${nodes.length} skills, ${hits} names touching, trunk ${Math.round(me.total)}`);
}

// Nothing of a branch may touch another one: neither its names, nor its boughs, nor the trunks that pass by.
{
  let hits = 0; const say = (...what) => { hits++; console.log("cross:", ...what); }, hit = (b, l) => l.pts.some(([x, y]) => x > b[0] - 40 && x < b[2] + 40 && y > b[1] - 40 && y < b[3] + 40);
  const near = (l, m) => l.pts.some((p) => m.pts.some((q) => dist(p, q) < 90));
  for (const f of FIELDS) for (const g of FIELDS) {
    if (f === g || !out[f.id].nodes) continue; const mine = out[f.id], other = out[g.id], lines = [other.trunk, ...Object.values(other.boughs ?? {})];
    for (const n of mine.nodes) { const b = box(n); if (lines.some((l) => hit(b, l))) say(n.id, "and a line of", g.id); if (f.id < g.id) for (const m of other.nodes ?? []) { const c = box(m); if (Math.min(b[2], c[2]) > Math.max(b[0], c[0]) && Math.min(b[3], c[3]) > Math.max(b[1], c[1])) say(n.id, "and", m.id); } }
    for (const [id, l] of Object.entries(mine.boughs)) if (lines.some((m) => near(l, m))) say("the bough", id, "of", f.id, "and a line of", g.id);
  }
  console.log(`${hits} touching between branches`);
}

// ---- 4. blank places, which grow like twigs from their trunk
{
  const rnd = random("plano"), written = Object.values(out).flatMap((m) => m.nodes ?? []), step = 318, spots = FIELDS.map(() => []), ribs = Object.values(out).flatMap((m) => Object.values(m.boughs ?? {}));
  for (let r = -26; r <= 26; r++) for (let q = -40; q <= 40; q++) {
    const p = [O[0] + (q + (r & 1) / 2) * step + (rnd() - 0.5) * 130, O[1] + r * step * 0.87 + (rnd() - 0.5) * 130];
    if (p[0] > PLATE[0] - 420 && p[0] < PLATE[2] + 420 && p[1] > PLATE[1] - 420 && p[1] < PLATE[3] + 420) continue;
    if (Math.hypot((p[0] - O[0]) / RX, (p[1] - O[1]) / RY) > 0.95) continue;
    if (Object.values(out).some(({ box: [x, y, w, hh] }) => p[0] > x - 160 && p[0] < x + w + 160 && p[1] > y - 260 && p[1] < y + hh + 260)) continue;
    if (written.some((n) => dist([n.x, n.y], p) < 470) || ribs.some((l) => nearest(l, p)[0] < 380)) continue;
    const near = FIELDS.map((f, i) => [...nearest(out[f.id].trunk, p), i]).sort((a, b) => a[0] - b[0]);
    if (isWritten(FIELDS[near[0][2]].id) || near[0][0] < 120 || near[0][0] > 700 || near[1][0] - near[0][0] < 170) continue;
    spots[near[0][2]].push({ p, d: near[0][0], s: near[0][1] });
  }
  FIELDS.forEach((f, i) => {
    const placed = [], { trunk } = out[f.id], stemOf = (s, off) => Math.max(60, s - off * 0.75 - 60), within = (b, [x, y], by) => x > b[0] - by && x < b[2] + by && y > b[1] - by && y < b[3] + by;
    if (!isWritten(f.id)) for (const s of LEAVES.filter((l) => l.field === f.id)) { // the blank place closest to the frame where its name fits
      const half = Math.max(R + 12, widest(s) * 6.9), fits = ({ p, d, s: along }) => { const b = box({ x: p[0], y: p[1], half }); return along > 520 && d > 190 && d < 460 && !FIELDS.some((g) => out[g.id].trunk.pts.some((q) => within(b, q, 40))) && !(out[f.id].nodes ?? []).some((n) => dist([n.x, n.y], p) < 560); };
      const spot = spots[i].filter(fits).sort((a, b) => a.s - b.s)[0]; if (!spot) throw new Error(`${f.id}: no place for ${s.id}`);
      const n = { id: s.id, x: spot.p[0], y: spot.p[1], half, stem: stemOf(spot.s, spot.d) }; (out[f.id].nodes ??= []).push(n); spots[i] = spots[i].filter((x) => !within(box(n), x.p, 45));
    }
    for (const { p, d: off, s } of spots[i].filter((x) => x.s > 520).sort((a, b) => a.d - b.d)) {
      const t = pointAt(trunk, s), side = Math.sign((p[0] - t.x) * -t.ty + (p[1] - t.y) * t.tx), stem = stemOf(s, off), root = pointAt(trunk, stem); let up = -1, cost = dist([root.x, root.y], p);
      placed.forEach((m, k) => { if (m.side !== side || m.off > off - 90 || m.s > s + 70) return; const c = dist(m.p, p) * 0.92; if (c < cost) { cost = c; up = k; } });
      placed.push({ p, off, s, side, up, stem });
    }
    out[f.id].blanks = placed;
  });
}

const n = Math.round, pair = (p) => `${n(p[0])},${n(p[1])}`, four = (l) => `[${l.c.map((p) => `[${pair(p)}]`).join(",")}]`;
const rows = FIELDS.map((f) => {
  const m = out[f.id], parts = [`box: [${m.box.map(n).join(",")}]`, `trunk: ${four(m.trunk)}`, `side: [${m.side.join(",")}]`, `above: ${m.above}`];
  if (m.boughs) parts.push(`boughs: { ${Object.entries(m.boughs).map(([id, l]) => `${id}: ${four(l)}`).join(", ")} }`, `names: { ${Object.entries(m.names).map(([id, p]) => `${id}: [${pair(p)}]`).join(", ")} }`);
  if (m.nodes) parts.push(`skills: {\n${m.nodes.map((s) => `   ${JSON.stringify(s.id)}: [${n(s.x)},${n(s.y)},${n(s.stem)}]`).join(",\n")}\n  }`);
  if (m.blanks?.length) parts.push(`blanks: [${m.blanks.map((b) => `[${pair(b.p)},${b.up},${n(b.stem)}]`).join(",")}]`);
  return `  ${f.id}: { ${parts.join(", ")} }`;
});
writeFileSync(new URL("src/plane-map.js", import.meta.url), `// Written by plane-map.mjs. The place of every field on the open plane, in the units of the body's plate.
//   box: x, y, w, h of the engraving   trunk, boughs: the four points of a Bezier curve   side: way out of the plate
//   names: where the name of each bough goes   skills: x, y and where its twig leaves the bough   blanks: x, y, blank it hangs from (-1 = the trunk), where on the trunk
const PLANE = { O: [${O}], RX: ${RX}, RY: ${RY}, plate: [${PLATE}], fields: {
${rows.join(",\n")}
} };
`);
console.log(FIELDS.length + " fields, " + Object.values(out).reduce((t, m) => t + (m.blanks?.length ?? 0), 0) + " blank places");
