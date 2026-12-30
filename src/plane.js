// The open plane, painted on one canvas behind the plate of the body: the paper, the sky it turns into, the trunks of the
// thirty fields, the skills of the branches already written and the ascensions. Everything is in the units of the plate.
//
// plane-map.js says where each thing goes, sky.js paints the sky and app.js lends the camera and what the person knows.
// Only the skills of the body are elements of the page. A branch has a hundred, so here they are paint, and branches.js
// lists them as buttons for whoever uses a keyboard, a screen reader or a phone.
function makePlane(app) {
  const { O, RX, RY, plate: FRAME, fields: SPOTS } = PLANE, R = 33; let far = 0.24; // under this zoom the plate is a small picture too
  const sky = makeSky({ O, RX, RY }), fields = [], leaves = [], leafOf = {}, fieldOf = {};
  const sheetOf = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; return [c, x]; };

  // ------------------------------------------------------------------ drawings made once
  function tube(pts, w0, w1, seed) { // a branch as in an engraving: two uneven contours and short hatching on the shaded side
    const rnd = random(seed), a = [], b = [], hatch = [], n = pts.length - 1; let drift = 0;
    pts.forEach((p, i) => {
      const q = pts[Math.min(n, i + 1)], o = pts[Math.max(0, i - 1)]; let nx = -(q[1] - o[1]), ny = q[0] - o[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const below = ny < 0 ? -1 : 1; // the shaded side changes where a branch turns back, and its contours don't
      drift = drift * 0.8 + (rnd() - 0.5) * 2; const w = (w0 + ((w1 - w0) * i) / n) / 2 + drift * 0.5;
      a.push([p[0] - nx * w, p[1] - ny * w]); b.push([p[0] + nx * w, p[1] + ny * w]);
      if (i && i < n) { const d = w * (0.8 + rnd() * 0.6); hatch[i] = [p[0] + nx * w * below, p[1] + ny * w * below, p[0] + nx * (w - d) * below + 3, p[1] + ny * (w - d) * below]; }
    });
    const run = (path, list, go) => list.forEach((p, i) => (i || !go ? path.lineTo(...p) : path.moveTo(...p)));
    const parts = []; for (let i = 0; i < n; i += 24) { // in stretches, so only the ones on screen are drawn
      const j = Math.min(n, i + 24), up = a.slice(i, j + 1), low = b.slice(i, j + 1), bed = new Path2D(), ink = new Path2D(), all = [...up, ...low]; run(bed, up, true); run(bed, [...low].reverse(), false); bed.closePath(); run(ink, up, true); run(ink, low, true);
      for (let q = i; q < j; q++) if (hatch[q]) { ink.moveTo(...hatch[q].slice(0, 2)); ink.lineTo(...hatch[q].slice(2)); } parts.push({ bed, ink, box: [Math.min(...all.map((q) => q[0])), Math.min(...all.map((q) => q[1])), Math.max(...all.map((q) => q[0])), Math.max(...all.map((q) => q[1]))] });
    }
    const middle = new Path2D(); run(middle, pts, true); return { parts, middle, w: (w0 + w1) / 2 };
  }
  const even = (line, gap) => { const all = line.len.at(-1), n = Math.max(6, Math.round(all / gap)); return Array.from({ length: n + 1 }, (_, i) => { const p = pointAt(line, (all * i) / n); return [p.x, p.y]; }); };
  function twig(from, stem, q) { // from its bough, or from the place it hangs from
    let p, t; if (stem === null) { const d = apart(from, q) || 1; p = from; t = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; } else { const s = pointAt(from, stem); p = [s.x, s.y]; t = [s.tx, s.ty]; }
    const d = apart(p, q) * 0.45, path = new Path2D(); path.moveTo(...p); path.quadraticCurveTo(p[0] + t[0] * d, p[1] + t[1] * d, ...q); return path;
  }
  for (const f of FIELDS) {
    const m = SPOTS[f.id], trunk = curve(m.trunk), [x, y, w, h] = m.box, me = { ...f, field: f, side: m.side, above: m.above, box: m.box, c: [x + w / 2, y + h / 2], line: trunk, total: trunk.len.at(-1), tube: tube(even(trunk, 26), 58, 26, f.id), boughs: [], leaves: [], blanks: [], lit: 0 };
    for (const [id, c] of Object.entries(m.boughs ?? {})) { const line = curve(c); me.boughs.push({ id, line, tube: tube(even(line, 24), 34, 15, f.id + id) }); }
    for (const s of LEAVES) if (s.field === f.id) { const [px, py, stem] = m.skills[s.id], from = me.boughs.find((b) => b.id === s.bough)?.line ?? trunk, leaf = { s, x: px, y: py, me, icon: new Path2D(ICONS[s.id]), twig: twig(from, stem, [px, py]) }; me.leaves.push(leaf); leaves.push(leaf); leafOf[s.id] = leaf; }
    for (const [px, py, up, stem] of m.blanks ?? []) me.blanks.push({ x: px, y: py, twig: up < 0 ? twig(trunk, stem, [px, py]) : twig([me.blanks[up].x, me.blanks[up].y], null, [px, py]) });
    const all = [...me.leaves, ...me.blanks, ...Object.values(m.names ?? {}).flatMap(([a, b]) => [{ x: a - 300, y: b - 60 }, { x: a + 300, y: b }])], xs = [...all.map((n) => n.x), x, x + w, f.exit[0]], ys = [...all.map((n) => n.y), y - 120, y + h + 160, f.exit[1]];
    me.view = [Math.min(...xs) - 150, Math.min(...ys) - 150, Math.max(...xs) + 150, Math.max(...ys) + 170]; me.names = m.names ?? {};
    fields.push(me); fieldOf[f.id] = me;
  }
  const WHOLE = [0, 1, 2, 3].map((i) => (i < 2 ? Math.min : Math.max)(...fields.map((f) => f.view[i])));

  // ------------------------------------------------------------------ colours: sepia on paper, bone on black, gold on the sky
  const PAPER_INK = { ground: "#e0ca9c", disc: "#ead8ac", on: "#f3e4ba", fg: "#26160b", dim: "#5c4327", faint: "#92754a", seg: "#c0a26c", known: "#94570f", knownText: "#7a3f08", rusty: "#2c7564", rustyText: "#1d5c4e", active: "#a23017", off: "#8f7449", nameOff: "#4c3719", gold: "#d9971c", bed: "#d6bf8e", bedOn: "#cf9c43", up: "#8a5205", bedUp: "#f0c566", iconRusty: "#2f5f53" };
  const SKY_INK = { ...PAPER_INK, ground: "#1a2f63", fg: "#fbeec8", dim: "#dcc990", faint: "#b7a878", seg: "#5b72a8", known: "#f0b63a", knownText: "#f5cb62", rustyText: "#93d6c4", rusty: "#5fb8a2", active: "#ff9a78", nameOff: "#e2e7f4", up: "#ffd46b" };
  const BLACK_INK = { ground: "#14110f", disc: "#1d1916", on: "#241f1a", fg: "#e8dcc0", dim: "#a99d85", faint: "#6f6656", seg: "#4a4136", known: "#d3a94c", knownText: "#d3a94c", rusty: "#c2683f", rustyText: "#dc7f52", active: "#e07a4e", off: "#8b806c", nameOff: "#c0b49a", gold: "#e8b144", bed: "#1b1714", bedOn: "#4a3614", up: "#ffd46b", bedUp: "#8a6420", iconRusty: "#c99a7c" };
  const NIGHT_INK = { ...BLACK_INK, ground: "#0f1836", nameOff: "#c6cce0", seg: "#3a4670", faint: "#7f8bb0", dim: "#c3b58f" };
  const inkAt = (x, y) => (app.old() ? (sky.night(x, y) ? SKY_INK : PAPER_INK) : sky.night(x, y) ? NIGHT_INK : BLACK_INK);
  const title = (s, italic = true) => (app.old() ? `${italic ? "italic " : ""}${s}px 'IM Fell English'` : `italic 500 ${s}px Cormorant`), text = (s, bold) => `${bold ? "700 " : ""}${s}px ${app.old() ? "Alegreya" : "'Alegreya Sans'"}`;

  // ------------------------------------------------------------------ pictures
  const picture = async (src) => { const i = new Image(); i.src = src; await i.decode(); return i; };
  const halves = (src) => { const list = [src]; while (list.at(-1).width > 90) { const s = list.at(-1), [c, x] = sheetOf(s.width >> 1, s.height >> 1); x.drawImage(s, 0, 0, c.width, c.height); list.push(c); } return list; }; // half sizes, so far away it doesn't flicker
  const pick = (list, px) => { let i = 0; while (i < list.length - 1 && list[i + 1].width >= px) i++; return list[i]; };
  function inked(img, width, color, most) { // only the ink of an engraving. `most`: how dark it may be, so the very dark ones can be read while they are off
    const [c, x] = sheetOf(width, Math.round((width * img.naturalHeight) / img.naturalWidth)); x.drawImage(img, 0, 0, c.width, c.height);
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data; let sum = 0;
    for (let i = 0; i < p.length; i += 4) sum += p[i + 3] = Math.min(255, Math.max(0, (238 - p[i]) / 205) * 1.08 * 255);
    const by = Math.min(1, (most * 255 * p.length) / 4 / (sum || 1)); if (by < 1) for (let i = 3; i < p.length; i += 4) p[i] *= by;
    x.putImageData(d, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return c;
  }
  const prints = new Map(), print = (f, on, px) => { // made the first time each size is needed: far away a tiny one is enough
    const size = px > 118 ? 480 : 118, key = f.id + on + size; if (!f.art) return null;
    if (!prints.has(key)) prints.set(key, halves(inked(f.art, size, on ? "#2b1407" : "#0c1838", on ? 1 : 0.44))); return pick(prints.get(key), px);
  };
  const spot = (stops) => { const [c, x] = sheetOf(256, 256), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([t, s]) => g.addColorStop(t, s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c; };
  const GLOW = spot([[0, "rgba(255,206,84,.95)"], [0.3, "rgba(255,190,60,.7)"], [0.62, "rgba(250,170,40,.24)"], [1, "rgba(250,170,40,0)"]]), HALO = spot([[0, "rgba(255,222,130,.95)"], [0.45, "rgba(255,205,96,.62)"], [1, "rgba(255,190,70,0)"]]);
  let grain = null, aged = null, ready = false, plate = null;
  async function prepare() { // the paper first; the sky and the engravings when the page already answers
    { const p = await picture(PAPER), c = document.createElement("canvas"); c.width = c.height = p.naturalWidth; const x = c.getContext("2d"); x.drawImage(p, 0, 0); grain = { size: p.naturalWidth, tiles: x.createPattern(c, "repeat") }; } app.repaint(); // made once: from a picture it costs 25 ms a frame
    const [c, x] = sheetOf(1500, 1000), rnd = random("viejo"), blot = (px, py, r, col, a) => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); };
    for (let i = 0; i < 90; i++) blot(rnd() * 1500, rnd() * 1000, 60 + rnd() * 170, rnd() < 0.55 ? "128,80,30" : "255,241,206", 0.05 + rnd() * 0.12);
    for (let i = 0; i < 160; i++) blot(rnd() * 1500, rnd() * 1000, 1 + rnd() * 3.4, "112,58,18", 0.14 + rnd() * 0.3);
    x.globalCompositeOperation = "destination-out"; for (const [gx, gy, dx, dy] of [[0, 0, 160, 0], [1500, 0, -160, 0], [0, 0, 0, 160], [0, 1000, 0, -160]]) { const g = x.createLinearGradient(gx, gy, gx + dx, gy + dy); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 1500, 1000); }
    aged = c;
    await Promise.all(fields.map(async (f) => { f.art = await picture(ASCENSIONS[f.id]); }));
    const dots = [...fields.flatMap((f) => f.blanks).map((n) => [n.x, n.y]), ...fields.flatMap((f) => Object.values(f.names)).flatMap(([x, y]) => [-420, -210, 0, 210, 420].map((a) => [x + a, y - 40])), ...leaves.flatMap((n) => [[n.x, n.y], ...[-190, 0, 190].flatMap((a) => [[n.x + a, n.y + 70], [n.x + a, n.y + 190]])])]; // no star behind a name
    sky.prepare({ dots, lines: fields.flatMap((f) => [...f.line.pts, ...f.boughs.flatMap((b) => b.line.pts)]), boxes: fields.map((f) => f.box), names: [...leaves.map((n) => [n.x, n.y]), ...fields.flatMap((f) => Object.values(f.names))] });
    for (const n of [...leaves, ...fields.flatMap((f) => f.blanks)]) n.dark = sky.night(n.x, n.y);
    ready = true; for (const f of fields) f.lit = app.risen(f.id) ? 1 : 0; still = null; app.repaint();
  }

  // ------------------------------------------------------------------ painting
  let ctx, k = 1, dpr = 1, now = 0, look = {}, labels = []; const pops = new Map(); // skill -> when it became Master
  const seen = ([x0, y0, x1, y1], b) => x1 > b[0] && x0 < b[2] && y1 > b[1] && y0 < b[3];
  const fades = new Map(), fade = (line, name) => { // a branch seen from afar: brown on the paper, gold on the sky
    const key = `${line.c} ${name} ${app.old()}`; if (fades.has(key)) return fades.get(key);
    const p = line.pts, i = p.findIndex((q) => sky.night(...q)), [day, dark] = app.old() ? [PAPER_INK, SKY_INK] : [BLACK_INK, NIGHT_INK], g = ctx.createLinearGradient(...p[0], ...p.at(-1)), t = i < 0 ? 1 : i / (p.length - 1);
    g.addColorStop(Math.max(0, t - 0.09), day[name]); g.addColorStop(Math.min(1, t + 0.05), (i < 0 ? day : dark)[name]); fades.set(key, g); return g;
  };
  const say = (what, x, y, font, name, line = 6) => { const c = inkAt(x, y); ctx.font = font; ctx.lineWidth = line; ctx.strokeStyle = c.ground; ctx.lineJoin = "round"; ctx.strokeText(what, x, y); ctx.fillStyle = c[name]; ctx.fillText(what, x, y); };
  function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - TAU / 4, q = i % 2 ? r * 0.44 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }
  const grow = () => (k * R < 4 ? 1 : Math.min(2, Math.max(1, 9.6 / (k * R)))); // from half way the medals are drawn larger, so their icons can still be told apart
  function glow(n) { // a Master shines, unless it is rusty
    if (!app.master(n.s.id) || app.rusted(n.s.id)) return; const t = pops.has(n.s.id) ? Math.min(1, (now - pops.get(n.s.id)) / 900) : 1, e = 1 - (1 - t) ** 3;
    const s = Math.max(R * 2.75 * grow(), 13 / k) * (0.4 + 0.6 * e + (t < 1 ? 0.5 * Math.sin(Math.PI * t) : 0)); ctx.globalAlpha = e * (app.dim(n.s.id) ? 0.2 : 1); ctx.drawImage(GLOW, n.x - s, n.y - s, s * 2, s * 2); ctx.globalAlpha = 1;
  }
  function crown(n) { // three stars over the skill, like a mastered job
    if (!app.master(n.s.id)) return; const rusty = app.rusted(n.s.id), px = k * R, r = Math.max(13.5, 4.6 / k), up = (px < 4 ? 0 : (R + 9) * grow()) + r * 1.15, t = pops.has(n.s.id) ? (now - pops.get(n.s.id)) / 1000 : 9;
    ctx.lineWidth = Math.max(1.6, 0.7 / k); ctx.strokeStyle = rusty ? "#5e6b52" : "#7d4703"; ctx.fillStyle = rusty ? "#d9c190" : "#f6bd35"; ctx.globalAlpha = app.dim(n.s.id) ? 0.2 : 1;
    [[-1, -0.1], [0, 0.34], [1, -0.1]].forEach(([i, lift], j) => { const g = Math.min(1, Math.max(0, (t - 0.25 - j * 0.16) / 0.35)); if (!g) return; star(n.x + i * r * 2.05, n.y - up - lift * r, r * (g < 1 ? 1 + 0.9 * Math.sin(Math.PI * g) : 1)); ctx.fill(); ctx.stroke(); }); ctx.globalAlpha = 1;
  }
  function medal(n) {
    const id = n.s.id, done = app.testsOf(id), on = done.length > 0, rusty = app.rusted(id), master = app.master(id), c = inkAt(n.x, n.y), tone = rusty ? c.rusty : master ? c.gold : c.known, mine = look.hover === id || look.chosen === id;
    const faded = app.dim(id) || (look.chosen && look.near && !look.near.has(id) && !mine); ctx.globalAlpha = faded ? 0.3 : 1;
    if (k * R < 4) { ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(R * (on ? 0.62 : 0.5), (on ? 2 : 1.5) / k), 0, TAU); ctx.fillStyle = on ? tone : c === PAPER_INK || c === BLACK_INK ? c.ground : "#a9b6d4"; ctx.fill(); if (!on && (c === PAPER_INK || c === BLACK_INK)) { ctx.lineWidth = Math.max(4, 0.8 / k); ctx.strokeStyle = c.faint; ctx.stroke(); } ctx.globalAlpha = 1; return; }
    const g = grow(), r = R * g; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, TAU); ctx.fillStyle = on ? c.on : c.disc; ctx.fill(); ctx.lineWidth = (mine ? 3.4 : 1.6) * g; ctx.strokeStyle = mine ? c.fg : c.faint; ctx.stroke(); ctx.lineWidth = 5 * g;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); const a = (i / 5) * TAU - TAU / 4; ctx.arc(n.x, n.y, r + 6 * g, a + 0.08, a + TAU / 5 - 0.08); ctx.strokeStyle = done.includes(i + 1) ? tone : c.seg; ctx.stroke(); }
    { ctx.save(); ctx.translate(n.x, n.y); ctx.scale(0.082 * g, 0.082 * g); ctx.translate(-256, -256); ctx.fillStyle = rusty ? c.iconRusty : on ? (app.old() ? PAPER_INK.fg : c.fg) : c.off; ctx.fill(n.icon); ctx.restore(); }
    ctx.globalAlpha = 1;
  }
  function caption(n) { // the name goes under the medal; seen from afar it looks for a side with room, or waits
    if (k < 0.105) return; const id = n.s.id, E = R * grow() + 7 * (grow() - 1), on = app.known(id), rusty = app.rusted(id), master = app.master(id), mine = look.hover === id || look.chosen === id, why = look.near?.get(id), rows = twoRows(n.s.name), size = Math.min(90, Math.max(25, 11.6 / k)); let dx = 0, dy = 0;
    if (app.dim(id) && !mine) return; if (look.chosen && look.near && !why && !mine) return;
    if (k < 0.42 && !mine && !why) {
      const half = Math.max(...rows.map((t) => t.length)) * size * 0.25, tall = rows.length * size + 8, at = (a, b) => [n.x - half + a * (half + E + 14), n.y + b, n.x + half + a * (half + E + 14), n.y + b + tall], free = (b) => !labels.some((o) => o[4] !== n && b[2] > o[0] && b[0] < o[2] && b[3] > o[1] && b[1] < o[3]);
      const hit = [[0, E + 8], [0, -E - 10 - tall], [1, -tall / 2], [-1, -tall / 2]].find((t) => free(at(...t))); if (!hit) return; labels.push(at(...hit)); dx = hit[0] * (half + E + 14); dy = hit[1] - E - 8;
    }
    rows.forEach((t, i) => say(t, n.x + dx, n.y + dy + E + 9 + (i + 1) * size, text(size, true), on || mine ? "fg" : "nameOff"));
    const under = why || (master ? (rusty ? T.ui.rustyLevel(T.ui.master) : T.ui.master) : on ? app.levelText(id) : ""); if (under && (k > 0.36 || master || why)) say(under, n.x + dx, n.y + dy + E + 7 + (rows.length + 1) * size, (why ? "italic " : "") + text(size * 0.84), why ? "fg" : rusty ? "rustyText" : "knownText");
  }
  function branch(t, line, name, bed, box) { // from afar one stroke is enough
    if (k < 0.16) { ctx.lineCap = "round"; ctx.lineWidth = Math.max(t.w, 1.6 / k); ctx.strokeStyle = fade(line, name); ctx.stroke(t.middle); }
    else { ctx.fillStyle = (app.old() ? PAPER_INK : BLACK_INK)[bed]; const near = t.parts.filter((p) => seen(p.box, box)); for (const p of near) ctx.fill(p.bed); ctx.strokeStyle = app.old() ? PAPER_INK[name] : BLACK_INK[name]; ctx.lineWidth = Math.max(1.8, 0.9 / k); for (const p of near) ctx.stroke(p.ink); }
    ctx.globalAlpha = 1;
  }
  function ground(box) { // the grain of the paper, its age and the drawing of the chart around the body
    const [x0, y0, x1, y1] = box, dark = !app.old(); ctx.fillStyle = (dark ? BLACK_INK : PAPER_INK).ground; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (!dark && grain) { let tile = 1400; while (tile * k < 420) tile *= 2; const s = tile / grain.size; grain.tiles.setTransform(new DOMMatrix([s, 0, 0, s, 0, 0])); ctx.fillStyle = grain.tiles; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
    if (!dark && aged) ctx.drawImage(aged, O[0] - 17500, O[1] - 12000, 35000, 24000);
    const line = (a) => (dark ? `rgba(232,220,192,${a * 0.6})` : `rgba(74,42,16,${a})`); ctx.lineWidth = Math.max(1.4, 0.7 / k);
    if (!dark) for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU - TAU / 4, c = Math.cos(a), s = Math.sin(a); ctx.strokeStyle = line(i % 4 ? 0.09 : 0.17); ctx.beginPath(); ctx.moveTo(236 + c * 160, 1712 + s * 160); ctx.lineTo(236 + c * 23000, 1712 + s * 23000); ctx.stroke(); }
    for (const [f, a] of [[0.46, 0.16], [0.47, 0.1]]) { ctx.strokeStyle = line(a); ctx.beginPath(); ctx.ellipse(O[0], O[1], RX * f, RY * f, 0, 0, TAU); ctx.stroke(); }
  }
  function veins() { // from afar, a line from each part of the body to the branch that leaves it, like the Zodiac Man of the old almanacs
    const c = app.old() ? PAPER_INK : BLACK_INK, ray = look.ray ?? look.trail ?? look.field, r = Math.max(15, 1.7 / k); ctx.lineJoin = "round";
    for (const mine of [false, true]) for (const { f, vein, from } of app.veins()) if ((f.id === ray) === mine) {
      ctx.globalAlpha = mine ? 1 : ray ? 0.3 : 0.6; ctx.strokeStyle = ctx.fillStyle = mine ? c.active : app.known(f.root) ? c.known : c.faint; ctx.lineWidth = Math.max(mine ? 13 : 6, (mine ? 2 : 0.8) / k); ctx.stroke(vein); ctx.beginPath(); ctx.arc(...from, mine ? r * 1.7 : r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function ascension(f, box) { // an engraving framed on the vault: pale and cold until it lights up
    const [x, y, w, h] = f.box, a = f.lit; if (!seen([x - 700, y - 700, x + w + 700, y + h + 700], box)) return;
    if (a > 0) {
      ctx.globalAlpha = a; ctx.drawImage(HALO, f.c[0] - w * 1.45, f.c[1] - h * 0.95, w * 2.9, h * 1.9); ctx.strokeStyle = "#ffcf5e"; ctx.lineWidth = Math.max(4, 0.9 / k); ctx.beginPath();
      for (let i = 0; i < 72; i++) { const t = (i / 72) * TAU, c = Math.cos(t), s = Math.sin(t), cut = Math.min((w / 2 + 34) / Math.abs(c || 1e-6), (h / 2 + 34) / Math.abs(s || 1e-6)), l = (i % 2 ? 60 : i % 4 ? 105 : 165) * a; ctx.moveTo(f.c[0] + c * cut, f.c[1] + s * cut); ctx.lineTo(f.c[0] + c * (cut + l), f.c[1] + s * (cut + l)); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    const near = look.field === f.id, edge = (d, width, col) => { ctx.lineWidth = width; ctx.strokeStyle = col; ctx.strokeRect(x - d, y - d, w + 2 * d, h + 2 * d); }, show = (on) => { const c = print(f, on, w * k * dpr); if (c) ctx.drawImage(c, x, y, w, h); };
    ctx.fillStyle = "#0e1c42"; ctx.globalAlpha = 0.5; ctx.fillRect(x - 34, y - 26, w + 76, h + 76); ctx.globalAlpha = 1; // the shadow it throws on the vault
    if (a < 1) { ctx.fillStyle = app.old() ? "#7189bb" : "#46557f"; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 0.86; show(false); }
    if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = "#fbeac0"; ctx.fillRect(x, y, w, h); show(true); }
    ctx.globalAlpha = 1; const g = Math.max(22, 1.6 / k); edge(g / 2, g, a > 0.5 ? "#d9a53a" : near ? "#c9b06c" : "#8d8258"); if (k > 0.1) { edge(3, 3, "#2a1a06"); edge(g, 4, a > 0.5 ? "#fff0b8" : "#cdbb84"); edge(g / 2, 2.4, a > 0.5 ? "#7d5410" : "#4f4a35"); }
  }

  // `cam` is the camera of app.js: a point of the plane is on screen at x * k + cam.x. `what`: hover, chosen, near (the
  // skills connected to the chosen one, with the reason), field, trail, names (false: only the drawing).
  function paint(target, cam, w, h, ratio, what = {}, time = performance.now()) {
    ctx = target; k = cam.k; dpr = ratio; now = time; look = what;
    ctx.setTransform(k * dpr, 0, 0, k * dpr, cam.x * dpr, cam.y * dpr); ctx.imageSmoothingQuality = "high"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 1; ctx.setLineDash([]);
    const box = [-cam.x / k, -cam.y / k, (w - cam.x) / k, (h - cam.y) / k], [x0, y0, x1, y1] = box, few = w < 760;
    ground(box); if (ready) { sky.wear(!app.old()); sky.paint(ctx, k, box); }
    const shown = fields.filter((f) => seen(f.view, box) || seen(FRAME, box)), close = (n) => n.x > x0 - 700 && n.x < x1 + 700 && n.y > y0 - 700 && n.y < y1 + 700; // a stem is shorter than that

    // the great branches, with the twigs behind them
    for (const f of shown) {
      const up = f.lit > 0.5, knows = app.level(f.root) >= 3 || f.leaves.some((n) => app.known(n.s.id)), red = (look.ray ?? look.trail) === f.id, name = red ? "active" : up ? "up" : knows ? "known" : "faint";
      ctx.lineCap = "round";
      for (const dark of [false, true]) { // on the paper and on the sky
        const c = app.old() ? (dark ? SKY_INK : PAPER_INK) : dark ? NIGHT_INK : BLACK_INK;
        ctx.beginPath(); ctx.strokeStyle = dark && app.old() ? "#8f9cc0" : c.faint; ctx.globalAlpha = 0.5; ctx.lineWidth = Math.max(5, 0.7 / k); for (const n of f.blanks) if (close(n) && n.dark === dark) ctx.stroke(n.twig);
        for (const on of [false, true]) { ctx.strokeStyle = on ? c.known : dark && app.old() ? "#8f9cc0" : c.faint; ctx.globalAlpha = on ? 0.95 : 0.7; ctx.lineWidth = Math.max(on ? 10 : 6.5, (on ? 1.2 : 0.8) / k); for (const n of f.leaves) if (close(n) && app.known(n.s.id) === on && n.dark === dark) ctx.stroke(n.twig); }
      }
      ctx.globalAlpha = 1;
      for (const b of f.boughs) { const own = f.leaves.filter((n) => n.s.bough === b.id), best = own.some((n) => app.master(n.s.id) && !app.rusted(n.s.id)), on = own.some((n) => app.known(n.s.id)); branch(b.tube, b.line, red ? "active" : best ? "up" : on ? "known" : "faint", best ? "bedUp" : on ? "bedOn" : "bed", box); }
      branch(f.tube, f.line, name, up ? "bedUp" : knows ? "bedOn" : "bed", box);
    }
    if (plate && k < far && seen(FRAME, box)) { ctx.drawImage(pick(plate.pictures, plate.w * k * dpr), plate.x, plate.y, plate.w, plate.h); veins(); }
    else if (app.wider() && grain && app.old()) { const g = app.wider(); ctx.save(); ctx.beginPath(); ctx.rect(FRAME[0] - g, FRAME[1], g, FRAME[3] - FRAME[1]); ctx.rect(FRAME[2], FRAME[1], g, FRAME[3] - FRAME[1]); ctx.clip(); ground([FRAME[0] - g, FRAME[1], FRAME[2] + g, FRAME[3]]); ctx.restore(); } // the sheet grew over the start of the branches
    for (const f of shown) ascension(f, box);

    // the skills: the blank places first, then the connections of the chosen one and the medals
    const pad = 130 / Math.max(k, 0.2), inside = (n) => n.x > x0 - pad && n.x < x1 + pad && n.y > y0 - pad && n.y < y1 + pad;
    for (const dark of [false, true]) { ctx.beginPath(); for (const f of shown) for (const n of f.blanks) if (inside(n) && n.dark === dark) { const r = Math.max(15, 1.2 / k); ctx.moveTo(n.x + r, n.y); ctx.arc(n.x, n.y, r, 0, TAU); } const c = inkAt(dark ? O[0] + RX : O[0], O[1]); ctx.fillStyle = dark ? (app.old() ? "#4c65a6" : "#2a3558") : c.ground; ctx.fill(); ctx.strokeStyle = dark && app.old() ? "#a9b6d4" : c.faint; ctx.lineWidth = Math.max(2.4, 0.6 / k); ctx.stroke(); }
    const near = leaves.filter(inside), arc = (a, b) => { ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2 + (b.y - a.y) * 0.18, (a.y + b.y) / 2 - (b.x - a.x) * 0.18, b.x, b.y); };
    if (k > 0.1) { // between what the person knows, a thread; from the chosen skill, a stronger one
      ctx.lineWidth = Math.max(2, 0.8 / k); ctx.strokeStyle = (app.old() ? SKY_INK : BLACK_INK).known; ctx.globalAlpha = look.chosen ? 0.1 : 0.4; ctx.beginPath(); for (const c of LEAF_LINKS) if (leafOf[c.a] && leafOf[c.b] && app.known(c.a) && app.known(c.b)) arc(leafOf[c.a], leafOf[c.b]); ctx.stroke(); ctx.globalAlpha = 1;
      const from = leafOf[look.chosen ?? look.hover]; if (from && look.near) for (const [width, tone] of [[7, inkAt(from.x, from.y).ground], [3, inkAt(from.x, from.y).active]]) { ctx.lineWidth = Math.max(width, (width * 0.6) / k); ctx.strokeStyle = tone; ctx.beginPath(); for (const id of look.near.keys()) if (leafOf[id]) arc(from, leafOf[id]); ctx.stroke(); }
    }
    { const e = (R + 8) * grow(); labels = near.map((n) => [n.x - e, n.y - e, n.x + e, n.y + e, n]); }
    for (const n of near) glow(n); for (const n of near) medal(n); for (const n of near) crown(n);
    if (what.names === false) return;

    // the names: the boughs from half way, the fields always
    if (k > 0.1) for (const f of shown) if (BRANCHES[f.id]) for (const [id, [x, y]] of Object.entries(f.names)) { const name = BRANCHES[f.id][TONGUE].boughs[id][0], s = Math.min(150, Math.max(84, 19 / k)), half = name.length * s * 0.22; say(name, x, y, title(s), "fg", s * 0.17); labels.push([x - half, y - s, x + half, y + s * 0.3]); }
    for (const n of [...near].sort((a, b) => app.level(b.s.id) - app.level(a.s.id))) caption(n);
    for (const f of shown) {
      if (few && k < 0.045 && f.lit < 0.5 && f.id !== look.trail) continue; // on a phone, far away, only the ones that shine
      const [x, y, w2, h2] = f.box, s = Math.max(Math.min(110, Math.max(72, (few ? 11 : 16.5) / k)) * (k < 0.075 && !few ? 1.35 : 1), (few ? 11 : 16) / k), more = k > 0.2, small = Math.max(46, 13 / k);
      say(f.field.name, x + w2 / 2, f.above ? y - 44 - (more ? small * 1.35 : 0) : y + h2 + 34 + s * 0.86, title(s), "fg", s * 0.18); if (more) say(app.about(f.id), x + w2 / 2, f.above ? y - 44 : y + h2 + 38 + s * 0.86 + small * 1.25, text(small), f.lit > 0.5 ? "knownText" : "dim", 9);
    }
  }
  function busy(time) { // what is still changing: stars that appear and ascensions that light up
    let on = false; for (const [id, t] of pops) if (time - t < 1400) on = true; else pops.delete(id);
    for (const f of fields) { const to = app.risen(f.id) ? 1 : 0; if (f.wait > time) { on = true; continue; } if (Math.abs(f.lit - to) > 0.004) { f.lit = app.calm() ? to : f.lit + (to - f.lit) * 0.075; on = true; } else f.lit = to; } return on;
  }
  const pop = (id) => pops.set(id, performance.now()), rise = (id) => { fieldOf[id].wait = performance.now() + (app.calm() ? 0 : 900); }; // the stars first, then the ascension

  // ------------------------------------------------------------------ what is under a point
  function under(x, y, zoom) {
    if (x > FRAME[0] - app.wider() && x < FRAME[2] + app.wider() && y > FRAME[1] && y < FRAME[3]) return zoom < far ? { body: true } : null; // the plate answers for itself
    let best = null, d = Math.max(R + 14, 9 / zoom); if (zoom > 0.1) for (const n of leaves) { const q = Math.hypot(n.x - x, n.y - y); if (q < d) { d = q; best = n.s.id; } } if (best) return { leaf: best };
    const f = fields.find(({ box: [a, b, w, h], above }) => x > a - 40 && x < a + w + 40 && y > b - (above ? 200 : 40) && y < b + h + (above ? 40 : 200)); return f ? { field: f.id } : {};
  }

  // ------------------------------------------------------------------ small map
  const SMALL = [O[0] - 13200, O[1] - 9000, O[0] + 13200, O[1] + 9000]; let still = null;
  function small(mini, cam, w, h, trail) {
    const m = mini.getContext("2d"), to = (x, y) => [((x - SMALL[0]) / (SMALL[2] - SMALL[0])) * mini.width, ((y - SMALL[1]) / (SMALL[3] - SMALL[1])) * mini.height], key = fields.map((f) => (f.lit > 0.5 ? 1 : 0)).join("") + trail + app.old();
    if (still?.key !== key) {
      const [c, x] = sheetOf(mini.width, mini.height), [p, q] = to(...O), [s] = to(O[0] + RX * 0.72, 0), [, t] = to(0, O[1] + RY * 0.72), day = app.old() ? "224,202,156" : "20,17,15"; x.lineCap = "round"; x.fillStyle = app.old() ? "#24407f" : "#121c42"; x.fillRect(0, 0, c.width, c.height);
      x.save(); x.translate(p, q); x.scale(s - p, t - q); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgb(${day})`); g.addColorStop(0.7, `rgb(${day})`); g.addColorStop(1, `rgba(${day},0)`); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore();
      for (const f of fields) { const on = f.lit > 0.5; x.strokeStyle = trail === f.id ? "#ff7a55" : on ? "#ffcf5e" : "#a99a72"; x.lineWidth = on || trail === f.id ? 2.8 : 1.5; for (const l of [f.line, ...f.boughs.map((b) => b.line)]) { x.beginPath(); l.pts.forEach((r) => x.lineTo(...to(...r))); x.stroke(); } const [a, b] = to(f.box[0], f.box[1]), [u, v] = to(f.box[0] + f.box[2], f.box[1] + f.box[3]); x.fillStyle = on ? "#ffcf5e" : "#8398c6"; x.fillRect(a, b, u - a, v - b); }
      const [a, b] = to(FRAME[0], FRAME[1]), [u, v] = to(FRAME[2], FRAME[3]); x.fillStyle = app.old() ? "#c9ae74" : "#3a332a"; x.fillRect(a, b, u - a, v - b); x.lineWidth = 2; x.strokeStyle = app.old() ? "#26160b" : "#a99d85"; x.strokeRect(a, b, u - a, v - b); still = { key, c };
    }
    m.drawImage(still.c, 0, 0); const [a, b] = to(-cam.x / cam.k, -cam.y / cam.k), [u, v] = to((w - cam.x) / cam.k, (h - cam.y) / cam.k), x = Math.max(2, a), y = Math.max(2, b); m.strokeStyle = "#ff7a55"; m.lineWidth = 3; m.strokeRect(x, y, Math.max(3, Math.min(mini.width - 2, u) - x), Math.max(3, Math.min(mini.height - 2, v) - y));
  }
  const spotOn = (u, v) => [SMALL[0] + u * (SMALL[2] - SMALL[0]), SMALL[1] + v * (SMALL[3] - SMALL[1])]; // a click on the small map

  return {
    WHOLE, far: (k) => { if (k) far = k; return far; }, prepare, paint, busy, pop, rise, under, small, spotOn, leafAt: (id) => leafOf[id], field: (id) => fieldOf[id], isReady: () => ready, night: (x, y) => ready && sky.night(x, y),
    setPlate: (p) => { plate = p && { ...p, pictures: halves(p.picture) }; }, along: (id, t) => { const f = fieldOf[id], p = pointAt(f.line, f.total * t); return [p.x, p.y]; },
  };
}
