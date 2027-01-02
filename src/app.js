// Homo Discens: a giant body with its skills around it. Point at a part and its skills grow out of it.
//
// Four layers share one camera (cam): two canvases with the engraving (dim body, light of the active part),
// a canvas with every line (branches and connections) and an SVG with the nodes, which carry clicks and keyboard.
// Behind them all, plane.js paints the open plane with the same camera: the branches that leave the body.
(() => {
  growBranches();
  const NS = "http://www.w3.org/2000/svg", R = 33; // node radius
  const $ = (id) => document.getElementById(id);
  const BUILTIN = SKILLS.map((s) => s.id); // what both figures share; adopt() adds the skills of the figure in use and the person's own
  const byId = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
  const regionOf = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
  const members = Object.fromEntries(REGIONS.map((r) => [r.id, SKILLS.filter((s) => s.region === r.id)]));
  const kin = Object.fromEntries(SKILLS.map((s) => [s.id, []])); // connections of each skill: [other, connection]
  const tie = (c) => { kin[c.a].push([c.b, c]); kin[c.b].push([c.a, c]); };
  CONNECTIONS.forEach(tie); const BUILTIN_LINKS = CONNECTIONS.length;
  const LEAF = Object.fromEntries(LEAVES.map((s) => [s.id, s])), skillOf = (id) => byId[id] ?? LEAF[id], ties = {}; // the skills of the branches, and what connects with them: [other, connection]
  const knot = (c) => { (ties[c.a] ??= []).push([c.b, c]); (ties[c.b] ??= []).push([c.a, c]); };
  LEAF_LINKS.forEach(knot);
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), touch = matchMedia("(hover: none)");
  const at = (id) => PLACE[id]; // [x, y, parent, depth]
  const stage = $("stage");
  const f = (v) => v.toFixed(1);

  const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent?.append(n); return n; };
  const h = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };

  // ------------------------------------------------------------------ state
  // The profile built into the file is the starting point; edits live in localStorage on top of it.
  const base = typeof PROFILE === "undefined" ? { name: "", skills: {} } : PROFILE;
  const KEY = "homo-discens:" + (base.name || "nuevo");
  let state = clean(base);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) { // a level still marked "?" was never confirmed, so a newer built-in profile can correct it
      const own = Object.fromEntries(Object.entries(saved.skills ?? {}).filter(([id, v]) => !(v?.unsure && base.skills[id])));
      state = clean({ ...saved, skills: { ...base.skills, ...own } });
    }
  } catch { /* private mode or damaged data: start from the built-in profile */ }

  speak(tongue(base.lang), state.figure);

  // Accept only known skills and valid values, so a damaged or foreign file can't break the page.
  function clean(data) {
    const out = { name: String(data.name ?? "").slice(0, 24), figure: Object.hasOwn(FIGURES, data.figure) ? data.figure : "hombre", sheet: data.sheet === "noche" ? "noche" : "papel", cover: !!data.cover, pelvis: !!data.pelvis, own: [], skills: {}, quiz: { answers: {}, guesses: {}, lastGuess: Number(data.quiz?.lastGuess) || 0 } };
    for (const o of Array.isArray(data.own) ? data.own.slice(0, 40) : []) {
      const id = String(o?.id), name = String(o?.name ?? "").trim().slice(0, 28);
      if (/^mia-[a-z0-9-]{1,40}$/.test(id) && name && regionOf[o.region] && !out.own.some((x) => x.id === id)) out.own.push({ id, name, region: o.region, links: (Array.isArray(o.links) ? o.links : []).map(String).slice(0, 30) });
    }
    for (const t of TOPICS) if (["si", "antes", "no"].includes(data.quiz?.answers?.[t.id])) out.quiz.answers[t.id] = data.quiz.answers[t.id];
    for (const { id } of ALL) if (typeof data.quiz?.guesses?.[id] === "boolean") out.quiz.guesses[id] = data.quiz.guesses[id];
    for (const id of [...ALL.map((s) => s.id), ...out.own.map((o) => o.id), ...LEAVES.map((s) => s.id)]) { // the skills of the other figure too, so changing it loses nothing
      const s = data.skills?.[id], feats = LEAF[id] || !(WAITING.includes(id) || id.startsWith("mia-")) ? doneFeats(s) : [];
      if (s) out.skills[id] = { ...scored(passedTests(s)), rusty: !!s.rusty, unsure: !!s.unsure, why: String(s.why ?? "").slice(0, 400), ...(feats.length && { feats, when: String(s.when ?? "").slice(0, STORY) }) };
    }
    return out;
  }
  const get = (id) => state.skills[id] ?? { level: 0 };
  const known = (id) => get(id).level > 0;
  const rusted = (id) => known(id) && !!get(id).rusty;
  const master = (id) => isMaster(get(id)); // the five tests and a feat: the skills still waiting for their branch and the person's own ones have none
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* not available */ } };
  const figure = () => FIGURES[state.figure];
  const old = () => state.sheet === "papel"; // sepia on old paper, or bone on black
  let wider = 0; // how much the sheet grew at each side to hold own skills
  const page = () => (old() ? SHEET : { x: -wider, y: 0, w: WORLD.w + 2 * wider, h: WORLD.h });

  // ------------------------------------------------------------------ filter
  // `pass` holds the skills that match; `carry` adds the ones their branches grow through, so the tree stays in one piece.
  // It is not saved: opening the map always shows everything.
  const filter = NO_FILTER(), sieve = { on: false, pass: new Set(), carry: new Set() };
  const reach = (id) => (kin[id] ?? ties[id]).filter(([o]) => known(o)).length, everything = () => [...SKILLS, ...LEAVES];
  function matches() {
    const { view, level, parts: some, text } = filter, q = plain(text), named = (s) => [s.name, s.role, ...(s.also ?? also(TONGUE)[s.id] ?? [])].some((n) => plain(n).includes(q));
    const by = { todo: () => true, se: (id) => get(id).level >= level, falta: (id) => !known(id), alcance: (id) => !known(id) && reach(id) > 1, oxidadas: (id) => rusted(id) && get(id).level >= level, dudas: (id) => !!get(id).unsure, mias: isOwn }[view];
    const found = everything().filter((s) => by(s.id) && (!some.length || some.includes(s.region ?? s.field)) && (!q || named(s)));
    return found.sort((a, b) => (view === "alcance" ? reach(b.id) - reach(a.id) : get(b.id).level - get(a.id).level));
  }
  function sift() { // applies the filter to the nodes; the lines read `sieve` when they are painted
    sieve.on = filter.view !== "todo" || filter.parts.length > 0 || !!plain(filter.text);
    sieve.pass = new Set(sieve.on ? matches().map((s) => s.id) : []); sieve.carry = new Set();
    for (let id of sieve.pass) for (; byId[id] && !sieve.carry.has(id); id = at(id)[2]) sieve.carry.add(id);
    for (const s of SKILLS) { const g = parts[s.id].g, off = sieve.on && !sieve.pass.has(s.id); g.classList.toggle("off", off); g.classList.toggle("hit", sieve.on && !off); if (!sieve.on) g.classList.remove("bare"); g.setAttribute("tabindex", s.region === region && !off ? 0 : -1); }
    for (const r of REGIONS) heads[r.id].classList.toggle("none", sieve.on && !members[r.id].some((s) => sieve.pass.has(s.id)));
    for (const b of document.querySelectorAll("[data-view]")) b.setAttribute("aria-pressed", b.dataset.view === filter.view);
    $("seen").hidden = !sieve.on; $("seen").textContent = T.ui.seen(sieve.pass.size, everything().length) + " ×"; $("seen").setAttribute("aria-label", T.ui.seenLong(sieve.pass.size, everything().length));
    sifted++; stale = true; $("views").hidden = !everything().some((s) => known(s.id));
    $("filters").classList.toggle("active", sieve.on || filter.links !== "todas");
  }
  // With a filter on, every match shows its name at once, far apart or not. As on a printed map, names get a little
  // smaller when two of them touch, and a level that does not fit is left out until the skill is pointed at.
  const ruler = document.createElement("canvas").getContext("2d"), meet = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  let sifted = 0, tidied = "";
  function tidy(ls) { // takes the size the names would have and returns the one that fits
    if (!sieve.on || narrow()) return ls;
    const key = sifted + "/" + ls.toFixed(2); if (tidied.startsWith(key + "=")) return +tidied.split("=")[1];
    const font = getComputedStyle(svg).getPropertyValue("--text"), hits = SKILLS.filter((s) => sieve.pass.has(s.id)).sort((a, b) => get(b.id).level - get(a.id).level);
    const wide = (text, css) => { ruler.font = `${css} ${font}`; return ruler.measureText(text).width / 2; };
    const discs = hits.map((s) => { const [x, y] = at(s.id); return [x - R - 8, y - R - 8, x + R + 8, y + R + 8]; }), titles = REGIONS.map((r) => heading(HUBS[r.id]));
    const names = (k) => hits.map((s) => { const [x, y] = at(s.id), rows = twoRows(s.name), half = Math.max(...rows.map((t) => wide(t, "700 27px"))) * k + 2; return [x - half, y + R + 12, x + half, y + R + 12 + 27 * k * rows.length]; });
    let k = ls, boxes = names(k);
    if (boxes.some((a, i) => boxes.some((b, j) => j !== i && (meet(a, b) || meet(a, discs[j]))))) boxes = names((k = Math.min(ls, 1.02)));
    const levels = [];
    hits.forEach((s, i) => {
      const [x] = at(s.id), node = parts[s.id], half = wide(node.sub.textContent, "400 22.5px") * k, b = [x - half, boxes[i][3] + 3, x + half, boxes[i][3] + 25 * k];
      const taken = discs.some((d, j) => j !== i && meet(b, d)) || boxes.some((d, j) => j !== i && meet(b, d)) || titles.some((d) => meet(b, d)) || levels.some((d) => meet(b, d));
      if (!taken) levels.push(b); node.g.classList.toggle("bare", taken);
    });
    tidied = `${key}=${k}`; return k;
  }
  const heading2 = () => (state.name ? (T.ui.title[filter.view] ?? T.ui.title[""])(state.name) : T.ui.anyone); // the title of the plate says what is on it

  // ------------------------------------------------------------------ lines
  // A branch drawn like a vessel in an engraving: two uneven contours and short hatching on the shaded side.
  function vessel(p, q, w0, w1, seed) {
    const rnd = random(seed), dx = q[0] - p[0], dy = q[1] - p[1], sway = (rnd() - 0.5) * 60;
    const c1 = [p[0] + dx * 0.42, p[1] + dy * 0.04 + sway], c2 = [q[0] - dx * 0.38, q[1] - dy * 0.12 - sway];
    const n = Math.max(12, Math.round(Math.hypot(dx, dy) / 10)), a = [], b = [], hatch = [];
    const on = (t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * p[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * q[i]); };
    let drift = 0;
    for (let i = 0; i <= n; i++) {
      const t = i / n, [x, y] = on(t), [x2, y2] = on(Math.min(1, t + 0.01)), [x0, y0] = on(Math.max(0, t - 0.01));
      let nx = -(y2 - y0), ny = x2 - x0; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      if (ny < 0) { nx = -nx; ny = -ny; } // shade always falls below
      drift = drift * 0.8 + (rnd() - 0.5) * 1.3;
      const w = (w0 + (w1 - w0) * t) / 2 + drift * 0.5, d = w * (0.9 + rnd() * 0.5);
      a.push([x - nx * w, y - ny * w]); b.push([x + nx * w, y + ny * w]);
      hatch.push([x + nx * w, y + ny * w, x + nx * (w - d) + 3, y + ny * (w - d)]);
    }
    return { a, b, hatch, whole: trace({ a, b, hatch }, 1) };
  }
  function trace({ a, b, hatch }, part) { // the first part (0-1) of a vessel, to draw it while it grows
    const n = Math.max(2, Math.ceil(a.length * part)), bed = new Path2D(), ink = new Path2D();
    const line = (path, pts, start) => pts.forEach(([x, y], i) => (i || !start ? path.lineTo(x, y) : path.moveTo(x, y)));
    const top = a.slice(0, n), low = b.slice(0, n);
    line(bed, top, true); line(bed, [...low].reverse(), false); bed.closePath();
    line(ink, top, true); line(ink, low, true);
    for (const [x, y, x2, y2] of hatch.slice(1, n - 1)) { ink.moveTo(x, y); ink.lineTo(x2, y2); }
    return { bed, ink };
  }

  let trunks = {}, twigs = {}, threads = [], exits = [];
  const way = (f) => [f.exit[0] + (f.exit[0] < 0 ? -wider : f.exit[0] > WORLD.w ? wider : 0), f.exit[1]]; // where a branch leaves the plate
  function shape() { // everything that depends on the figure
    const { anchors } = figure();
    trunks = Object.fromEntries(REGIONS.map((r) => [r.id, vessel(anchors[r.id], HUBS[r.id], 24, 17, r.id)]));
    twigs = Object.fromEntries(SKILLS.map((s) => { const [x, y, from, d] = at(s.id); return [s.id, vessel(from ? at(from) : HUBS[s.region], [x, y], Math.max(7, 17 - d * 2.6), Math.max(5, 14 - d * 2.6), s.id)]; }));
    // Connections. Inside a region they are short arcs; between regions they run through the body, bent towards both parts.
    threads = CONNECTIONS.map(({ a, b }) => {
      const p = at(a), q = at(b), ra = byId[a].region, rb = byId[b].region, path = new Path2D();
      path.moveTo(p[0], p[1]);
      if (ra === rb) path.quadraticCurveTo((p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.22, (p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.22, q[0], q[1]);
      else { const u = anchors[ra], v = anchors[rb]; path.bezierCurveTo(u[0], u[1], v[0], v[1], q[0], q[1]); }
      return { a, b, ra, rb, path };
    });
    exits = FIELDS.map((f) => { // inside the plate a branch is only a thread, from the skill it grows from to its sign
      const [x, y] = at(f.root), [ex, ey] = way(f), [sx, sy] = PLANE.fields[f.id].side, path = new Path2D(), part = byId[f.root].region, stem = [], vein = new Path2D(); path.moveTo(x, y);
      path.bezierCurveTo(x + (ex - x) * 0.3, y + (ey - y) * 0.1, ex - sx * 260, ey - sy * 260, ex, ey);
      for (let id = f.root; id; id = at(id)[2]) stem.unshift(id); // from the body to the frame: the part, its trunk, the skills on the way
      vein.moveTo(...anchors[part]); vein.lineTo(...HUBS[part]); for (const id of stem) vein.lineTo(at(id)[0], at(id)[1]); vein.addPath(path); return { f, path, part, stem, vein, from: anchors[part] };
    });
    svgRoots();
  }

  // The canvases use the same colours as the style sheet. The numbers are opacities that depend on the ground.
  let INK, BONE, FAINT, GOLD, RUST, ACTIVE, PULSE, web;
  function dress() {
    document.documentElement.dataset.theme = state.sheet;
    const css = getComputedStyle(document.documentElement);
    [INK, BONE, FAINT, GOLD, RUST, ACTIVE, PULSE] = ["ground", "thread", "fg-faint", "known", "rusty", "active", "pulse"].map((n) => css.getPropertyValue("--" + n).trim());
    web = old() ? { idle: 0.15, live: 0.42, mine: 0.3, mineLive: 0.62, rest: 0.05, off: 0.62, on: 0.95 } : { idle: 0.09, live: 0.26, mine: 0.2, mineLive: 0.5, rest: 0.03, off: 0.5, on: 0.8 };
    stage.style.backgroundImage = old() ? `url(${PAPER})` : "none";
  }
  const lost = (id) => sieve.on && !sieve.carry.has(id);
  const tone = (id) => (rusted(id) ? RUST : known(id) ? GOLD : FAINT);

  // look = { region, grow (0-1), skill, time }: what is active when the lines are painted.
  function paintLines(ctx, view, look) {
    const { region, grow = 1, skill, time = 0, hide, open } = look, thin = (px) => Math.max(px * 1.5, px / view.k * 0.8);
    ctx.setTransform(view.k * view.dpr, 0, 0, view.k * view.dpr, view.x * view.dpr, view.y * view.dpr);
    ctx.lineCap = "round";
    for (const t of threads) {
      const live = known(t.a) && known(t.b), mine = region && (t.ra === region || t.rb === region);
      if ((skill && (t.a === skill || t.b === skill)) || (hide && (t.ra === hide || t.rb === hide))) continue;
      if (filter.links === "ninguna" || (filter.links === "mias" && !live)) continue;
      if (sieve.on && !(sieve.pass.has(t.a) && sieve.pass.has(t.b)) && !(filter.view === "alcance" && ((sieve.pass.has(t.a) && known(t.b)) || (sieve.pass.has(t.b) && known(t.a))))) continue;
      ctx.globalAlpha = skill ? web.rest : region ? (mine ? (live ? web.mineLive : web.mine) * grow : web.rest) : live ? web.live : web.idle;
      ctx.strokeStyle = live ? GOLD : BONE; ctx.lineWidth = thin(live ? 1 : 0.8);
      ctx.stroke(t.path);
    }
    if (open) { ctx.setLineDash([22, 13]); for (const { f, path } of exits) { const on = (ray ?? trail) === f.id, live = known(f.root); ctx.globalAlpha = on ? 0.95 : skill || region ? 0.12 : live ? 0.55 : 0.28; ctx.strokeStyle = on ? ACTIVE : live ? GOLD : FAINT; ctx.lineWidth = thin(on ? 3 : 2); ctx.stroke(path); } ctx.setLineDash([]); }
    const branch = (v, color, on, part, rest = web.on, ghost = false) => { // ghost: filtered out, only a trace of it
      if (part <= 0) return;
      const { bed, ink } = part < 1 ? trace(v, part) : v.whole;
      ctx.globalAlpha = ghost ? 0.05 : on ? 0.9 : region ? 0.25 : 0.7; ctx.fillStyle = INK; ctx.fill(bed);
      ctx.globalAlpha = ghost ? 0.1 : on ? 1 : region ? 0.12 : color === FAINT ? web.off : rest; ctx.strokeStyle = color; ctx.lineWidth = thin(1); ctx.stroke(ink);
    };
    for (const s of SKILLS) if (s.region !== region && s.region !== hide) branch(twigs[s.id], tone(s.id), false, 1, web.on, lost(s.id));
    for (const r of REGIONS) if (r.id !== region && r.id !== hide) branch(trunks[r.id], members[r.id].some((s) => known(s.id)) ? GOLD : FAINT, false, 1, web.on - 0.2, sieve.on && !members[r.id].some((s) => sieve.pass.has(s.id)));
    if (region) { // the branch grows from the body outwards, one level of depth after another
      const deep = Math.max(...members[region].map((s) => at(s.id)[3])) + 1, step = (d) => Math.min(1, grow * (deep + 1) * 0.8 - d * 0.8);
      branch(trunks[region], ACTIVE, true, step(0));
      for (const s of members[region]) branch(twigs[s.id], tone(s.id), true, step(at(s.id)[3]), web.on, lost(s.id));
    }
    if (open && (ray ?? trail)) { const { part, stem } = exits.find(({ f }) => f.id === (ray ?? trail)); branch(trunks[part], ACTIVE, true, 1); for (const id of stem) branch(twigs[id], ACTIVE, true, 1); } // the whole way of a branch, from the body
    if (skill) for (const t of threads) if (t.a === skill || t.b === skill) { // the connections of one skill, with a pulse that travels along them
      ctx.globalAlpha = 0.9; ctx.strokeStyle = INK; ctx.lineWidth = thin(4); ctx.stroke(t.path);
      ctx.globalAlpha = 1; ctx.strokeStyle = known(t.a) && known(t.b) ? ACTIVE : BONE; ctx.lineWidth = thin(1.6); ctx.stroke(t.path);
      if (!calm.matches && time) { ctx.setLineDash([26, 240]); ctx.lineDashOffset = (t.a === skill ? -1 : 1) * time * 0.28; ctx.strokeStyle = PULSE; ctx.lineWidth = thin(old() ? 2.2 : 3); ctx.stroke(t.path); ctx.setLineDash([]); }
    }
    ctx.globalAlpha = 1;
  }

  // ------------------------------------------------------------------ nodes
  const svg = $("map"), view = el("g", {}, svg);
  const roots = el("g", {}, view), parts = {}, heads = {};
  const arc = (r, a0, a1) => { const c = (a) => f(r * Math.sin(a)) + " " + f(-r * Math.cos(a)); return `M${c(a0)}A${r} ${r} 0 0 1 ${c(a1)}`; };
  function svgRoots() { roots.replaceChildren(...REGIONS.map((r) => { const [cx, cy] = figure().anchors[r.id]; return el("circle", { class: "root", cx, cy, r: 7, "data-root": r.id }); })); }

  function draw() {
    for (const r of REGIONS) {
      const [x, y] = HUBS[r.id], g = el("g", { class: "region", transform: `translate(${x} ${y})`, tabindex: 0, role: "button", "data-region": r.id }, view);
      const title = el("text", { class: "title", y: -24 }, g); el("tspan", {}, title).textContent = r.name; el("tspan", { class: "count", dx: 12 }, title); heads[r.id] = g;
    }
    for (const id of BUILTIN) parts[id] = drawNode(byId[id]);
    signs();
    const { w, h: hh } = WORLD, right = w - 60;
    el("text", { class: "plate", x: right, y: hh - 142, id: "plate" }, view); el("text", { class: "plate2", x: right, y: hh - 103, id: "plate2" }, view); el("text", { class: "plate2 key", x: right, y: hh - 72, id: "key" }, view).textContent = T.plane.key;
    el("text", { class: "credit", x: right, y: hh - 44, id: "credit" }, view); el("text", { class: "credit", x: right, y: hh - 20, id: "credit2" }, view).textContent = T.ui.icons;
  }
  // Around the frame, a sign for each branch where it leaves the plate. They keep their size on screen.
  function signs() {
    view.querySelectorAll(".sign").forEach((n) => n.remove());
    const font = `${old() ? "italic 17px 'IM Fell English'" : "italic 500 18px Cormorant"}`; let up = 0; ruler.font = font;
    for (const f of FIELDS) {
      const [x, y] = way(f), [sx, sy] = PLANE.fields[f.id].side, w = Math.ceil(ruler.measureText(f.name).width) + 20, hh = 26, corner = sx && sy, g = el("g", { class: "sign", transform: `translate(${x} ${y})`, tabindex: 0, role: "button", "data-field": f.id, "aria-label": T.plane.sign(f.name) }, view);
      const bx = corner ? -w + 14 : sx ? (sx < 0 ? -w - 9 : 9) : -w / 2, by = corner ? -hh - 9 : sx ? -hh / 2 : sy > 0 ? 9 : -hh - 9 - (up++ % 2 ? hh + 5 : 0), tab = el("g", { class: "tab" }, g);
      el("rect", { x: bx, y: by, width: w, height: hh, rx: 2 }, tab); el("text", { x: bx + w / 2, y: by + 18 }, tab).textContent = f.name;
      g.classList.toggle("ripe", written(f.id));
    }
  }
  function drawNode(s) {
    const [x, y, , depth] = at(s.id), g = el("g", { class: "node", transform: `translate(${x} ${y})`, tabindex: -1, role: "button", "data-id": s.id }, view);
    g.style.setProperty("--d", (depth * 0.075).toFixed(3) + "s");
    const dot = el("circle", { class: "dot" }, g), m = el("g", { class: "med" }, g);
    el("circle", { class: "halo", r: R + 14 }, m); el("circle", { class: "disc", r: R }, m);
    const segs = [0, 1, 2, 3, 4].map((i) => { const step = (Math.PI * 2) / 5; return el("path", { class: "seg", d: arc(R + 6, i * step + 0.07, (i + 1) * step - 0.07) }, m); });
    if (ICONS[s.id]) el("path", { d: ICONS[s.id] }, el("g", { class: "icon", transform: "translate(-21 -21) scale(.082)" }, m));
    else el("text", { class: "icon initial", y: 15 }, m).textContent = s.name[0]; // an own skill gets its initial, like a drop cap
    let d = ""; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, r0 = R + 11, r1 = R + (i % 4 ? 15 : 20); d += `M${f(r0 * Math.cos(a))} ${f(r0 * Math.sin(a))}L${f(r1 * Math.cos(a))} ${f(r1 * Math.sin(a))}`; }
    const shine = el("g", { class: "shine" }); [26, 20, 14].forEach((r) => el("circle", { r: R + r }, shine)); m.prepend(shine); // a Master shines and wears three stars, as on the open plane
    const crown = el("g", { class: "crown" }, m); [-0.62, 0, 0.62].forEach((a) => { const g = el("g", { transform: `translate(${f((R + 9) * Math.sin(a))} ${f(-(R + 9) * Math.cos(a))})` }, crown); el("path", { d: "M0-13l3.5 8.2 8.9.8-6.7 5.9 2 8.7L0 6l-7.7 4.6 2-8.7-6.7-5.9 8.9-.8z" }, g); });
    const ticks = el("path", { class: "ticks", d }, m), label = el("text", { y: R + 10 }, m);
    twoRows(s.name).forEach((t) => (el("tspan", { class: "name", x: 0, dy: "1em" }, label).textContent = t));
    const sub = el("tspan", { class: "sub", x: 0, dy: "1.1em" }, label);
    const ask = el("g", { class: "ask", transform: `translate(${R - 4} ${-R + 2})` }, m); el("circle", { r: 13 }, ask); el("text", { y: 7 }, ask).textContent = "?";
    return { g, dot, segs, ticks, sub, ask };
  }

  // ------------------------------------------------------------------ own skills
  // What someone adds in their own words. Each one looks for the closest free place next to its part of the body;
  // when there is none, the sheet grows at both sides.
  const isOwn = (id) => id.startsWith("mia-");
  function spot(region, name) {
    const left = HUBS[region][0] < WORLD.w / 2, own = [HUBS[region], ...members[region].map((s) => at(s.id))], side = left ? Math.min : Math.max;
    const busy = [...SKILLS.flatMap((s) => footprint(s.name, at(s.id)).boxes), ...REGIONS.map((r) => heading(HUBS[r.id])), ...TAKEN]; let best = null;
    for (let y = 150; y < WORLD.h - 135; y += 20) {
      const edge = side(...SPAN.slice(Math.max(0, Math.floor((y - 100) / 50)), Math.ceil((y + 90) / 50)).map((s) => s[left ? 0 : 1])) + (left ? -118 : 118);
      for (let i = 0; i < 130; i++) {
        const x = edge + i * (left ? -20 : 20), { half, boxes } = footprint(name, [x, y]), out = Math.max(0, half + 12 - x, x + half + 12 - WORLD.w);
        const cost = Math.min(...own.map((p) => Math.hypot(p[0] - x, p[1] - y))) + (out ? 160 + out : 0);
        if ((best && cost >= best.cost) || boxes.some((a) => busy.some((b) => a[0] < b[2] + 6 && a[2] > b[0] - 6 && a[1] < b[3] && a[3] > b[1]))) continue;
        best = { cost, p: [x, y] };
      }
    }
    return best?.p ?? [left ? 0 : WORLD.w, 900];
  }
  function parent(region, p) { // the closest skill of its region whose branch does not run over another one
    const far = (o, a, b) => { const l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((o[0] - a[0]) * (b[0] - a[0]) + (o[1] - a[1]) * (b[1] - a[1])) / l)); return Math.hypot(o[0] - a[0] - t * (b[0] - a[0]), o[1] - a[1] - t * (b[1] - a[1])); };
    const from = [{ id: null, q: HUBS[region] }, ...members[region].map((s) => ({ id: s.id, q: at(s.id) }))].map((o) => ({ ...o, cost: Math.hypot(o.q[0] - p[0], o.q[1] - p[1]) + SKILLS.filter((s) => s.id !== o.id && far(at(s.id), o.q, p) < 60).length * 400 }));
    return from.sort((a, b) => a.cost - b.cost)[0].id;
  }
  function adopt() { // puts on the map what is not the same for everyone: the skills of the figure in use, then the person's own
    for (const s of SKILLS.slice(BUILTIN.length)) { parts[s.id]?.g.remove(); members[s.region] = members[s.region].filter((x) => x !== s); for (const o of [parts, byId, kin]) delete o[s.id]; if (isOwn(s.id)) delete PLACE[s.id]; }
    SKILLS.splice(BUILTIN.length); CONNECTIONS.splice(BUILTIN_LINKS);
    const fixed = new Set(CONNECTIONS); for (const id of BUILTIN) kin[id] = kin[id].filter(([, c]) => fixed.has(c));
    for (const id in ties) if (!(ties[id] = ties[id].filter(([, c]) => !c.own)).length) delete ties[id];
    const enter = (s) => {
      SKILLS.push(s); byId[s.id] = s; members[s.region].push(s); kin[s.id] = [];
      parts[s.id] = drawNode(s); if (s.region === region) { parts[s.id].g.classList.add("show"); parts[s.id].g.setAttribute("tabindex", 0); }
    }, link = (c) => { CONNECTIONS.push(c); tie(c); };
    for (const s of SEXED) if (s.only === state.figure) enter(s);
    for (const c of SEXED_LINKS) if (byId[c.a] && byId[c.b]) link(c);
    for (const o of state.own) {
      const p = spot(o.region, o.name), from = parent(o.region, p); PLACE[o.id] = [...p, from, (from ? at(from)[3] : 0) + 1];
      enter({ id: o.id, region: o.region, name: o.name, role: "", tests: T.ui.ownTests });
    }
    for (const o of state.own) for (const b of new Set(o.links)) if (byId[b] && b !== o.id && !kin[o.id].some(([x]) => x === b)) link({ a: o.id, b, why: T.ui.byYou });
    for (const o of state.own) for (const b of new Set(o.links)) if (LEAF[b]) knot({ a: o.id, b, why: T.ui.byYou, own: true }); // to a skill that left the body when its branch was written
    const over = Math.max(0, ...state.own.map((o) => { const x = at(o.id)[0], { half } = footprint(o.name, at(o.id)); return Math.max(half + 12 - x, x + half + 12 - WORLD.w); }));
    if (Math.ceil(over) !== wider) { wider = Math.ceil(over); SHEET.x = -40 - wider; SHEET.w = 3920 + 2 * wider; sheet(); signs(); if ($("back").hidden) { cancelAnimationFrame(flight); cam = home(); } }
  }
  let ready = false; // the typefaces of the sheet
  function sheet() { if (!ready) return; const c = $("sheet"); c.width = SHEET.w; c.height = SHEET.h; const x = c.getContext("2d"); x.translate(-SHEET.x, -SHEET.y); drawSheet(x); shot = false; }
  function addOwn(name, where) {
    const clean = name.trim().slice(0, 28), base = "mia-" + (clean.normalize("NFD").replace(/[^\w]+/g, "-").replace(/_/g, "-").toLowerCase().replace(/^-+|-+$/g, "").slice(0, 32) || "x"); let id = base;
    const same = state.own.find((o) => o.name.toLowerCase() === clean.toLowerCase()); if (same) return same.id;
    for (let i = 2; state.own.some((o) => o.id === id); i++) id = `${base}-${i}`;
    state.own.push({ id, name: clean, region: where, links: [] }); return id;
  }
  const rebuild = () => { adopt(); shape(); apply(); refresh(); persist(); };

  const levelText = (id) => { const name = master(id) ? T.plane.master : LEVELS[get(id).level]; return rusted(id) ? T.ui.rustyLevel(name) : name; };
  const note = (id) => (filter.view === "alcance" && sieve.pass.has(id) ? T.ui.linked(reach(id)) : tag(id));
  const tag = (id) => (rusted(id) ? T.ui.rusty : known(id) ? levelText(id) : ""); // under the name; the ring already shows the level
  function refresh() { // everything that depends on the levels
    for (const s of SKILLS) {
      const v = get(s.id), p = parts[s.id];
      p.g.classList.toggle("on", known(s.id)); p.g.classList.toggle("rusty", rusted(s.id)); p.g.classList.toggle("master", master(s.id));
      p.dot.setAttribute("r", 6 + v.level * 1.7);
      p.segs.forEach((seg, i) => seg.classList.toggle("on", i < v.level));
      p.ticks.style.display = v.level === 5 && !master(s.id) ? "" : "none"; p.ask.style.display = v.unsure ? "" : "none";
      p.g.setAttribute("aria-label", `${s.name}: ${levelText(s.id)}`);
    }
    for (const r of REGIONS) {
      const n = members[r.id].filter((s) => known(s.id)).length, t = T.ui.skills(n, members[r.id].length);
      heads[r.id].querySelector(".count").textContent = `${n}/${members[r.id].length}`; heads[r.id].setAttribute("aria-label", `${r.name}. ${r.motto}. ${t}`);
    }
    survey(); sift(); $("plate").textContent = heading2(); // the title of the plate depends on which ascensions are lit
    $("plate2").textContent = summary();
    $("credit").textContent = figure().credit;
    document.title = state.name ? `Homo Discens: ${state.name}` : "Homo Discens - Human Skill Tree";
    for (const b of document.querySelectorAll("[data-figure]")) b.setAttribute("aria-pressed", b.dataset.figure === state.figure);
    for (const b of document.querySelectorAll("[data-sheet]")) b.setAttribute("aria-pressed", b.dataset.sheet === state.sheet);
    $("cover").checked = state.cover; $("pelvis").checked = state.pelvis;
    subs(); filters?.draw(); lightBody(); if (filters) place(); repaint();
  }
  // How far each written branch is from its ascension. It is worked out here once, and not at every frame.
  const ascents = {}, ascent = (id) => ascents[id] ?? { steps: [], lit: false };
  function survey(quiet) {
    stale = true;
    for (const f of FIELDS) if (written(f.id)) {
      const steps = climb(f.id, get), lit = steps.every((s) => s.ok), was = ascents[f.id]?.lit; ascents[f.id] = { steps, lit };
      if (quiet || was === undefined || was === lit) continue;
      if (lit) plane.rise(f.id); hint((lit ? T.plane.rises : T.plane.falls)(f.ascension));
    }
  }
  let hush = 0; function hint(text) { const s = $("say"); s.textContent = text; s.classList.add("on"); clearTimeout(hush); hush = setTimeout(() => s.classList.remove("on"), 3200); }

  function summary(hide) {
    const all = SKILLS.filter((s) => s.region !== hide), links = CONNECTIONS.filter((c) => byId[c.a].region !== hide && byId[c.b].region !== hide);
    return [title(hide), T.ui.skills(all.filter((s) => known(s.id)).length, all.length), T.ui.links(links.filter((c) => known(c.a) && known(c.b)).length, links.length)].filter(Boolean).join(". ");
  }
  // The class: the role of the best skill in the two parts of the body, or branches, whose three best skills add up to most levels.
  function title(hide) {
    const fresh = (s) => (rusted(s.id) ? 0 : get(s.id).level + (master(s.id) ? 1 : 0)), best = (list) => { const own = list.filter((s) => s.role).sort((a, b) => fresh(b) - fresh(a)); return { sum: own.slice(0, 3).reduce((t, s) => t + fresh(s), 0), top: own[0] }; };
    const far = FIELDS.filter((f) => BRANCHES[f.id]).map((f) => { const { sum, top } = best(LEAVES.filter((s) => s.field === f.id)); return ascent(f.id).lit ? { sum: 99, role: forFigure(BRANCHES[f.id][TONGUE].title, state.figure) } : { sum, role: top.role }; }); // an ascension gives its own title
    const roles = REGIONS.filter((r) => r.id !== hide).map((r) => { const { sum, top } = best(members[r.id]); return { sum, role: T.role(top.role, state.figure) }; }).concat(far)
      .filter((r) => r.sum).sort((a, b) => b.sum - a.sum).slice(0, 2).map((r) => r.role);
    return roles.length ? T.roles(roles[0], roles[1] && T.low(roles[1])) : "";
  }

  // ------------------------------------------------------------------ the engraving
  const lamp = (id) => figure().lit[id] ?? figure().zones[id]; // the circles that light a part
  const images = {}, inks = {}; let whole = null, picture = null, turn = 0;
  // The engraving taken apart for the paper: only its ink, in two colours, and its silhouette in white chalk.
  function takeInk(img) {
    const W = img.naturalWidth, H = img.naturalHeight, [c, x] = canvas(W, H); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, W, H), p = d.data;
    for (let i = 0; i < p.length; i += 4) p[i + 3] = Math.min(255, Math.max(0, (238 - p[i]) / 205) * 1.08 * p[i + 3]); // darker = more ink
    x.putImageData(d, 0, 0);
    const dye = (from, color) => { const [t, y] = canvas(W, H); y.drawImage(from, 0, 0); y.globalCompositeOperation = "source-in"; y.fillStyle = color; y.fillRect(0, 0, W, H); return t; };
    return { sepia: dye(c, "#321808"), chalk: dye(img, "#fbedc6"), sanguine: dye(c, "#8f220c"), blush: dye(img, "#c8573a") };
  }
  const within = (zones, B, k, alpha, reach, source) => { // a layer that shows through circles of light
    const [t, x] = canvas(source.width, source.height); (Array.isArray(zones[0][0]) ? zones : [zones]).forEach((z, i) => beam(x, z, B, k, Array.isArray(alpha) ? alpha[i] : alpha, reach));
    x.globalCompositeOperation = "source-in"; x.drawImage(source, 0, 0); return t;
  };
  const canvas = (w, hh) => { const c = h("canvas", { width: w, height: hh }), x = c.getContext("2d"); x.imageSmoothingQuality = "high"; return [c, x]; };
  function beam(ctx, zones, B, k, alpha, reach) { // soft circles of light
    for (const [x, y, r] of zones) {
      const cx = (x - B.x) * k, cy = (y - B.y) * k, rr = r * reach * k, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
      g.addColorStop(0, `rgba(0,0,0,${alpha})`); g.addColorStop(0.45, `rgba(0,0,0,${alpha * 0.82})`); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
    }
  }
  function shade(ctx, B, k) {
    ctx.globalCompositeOperation = "source-atop";
    for (const [x, y, rx, ry] of figure().shade) {
      ctx.save(); ctx.translate((x - B.x) * k, (y - B.y) * k); ctx.scale(rx * k, ry * k);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.9);
      for (const [t, a] of [[0, 0.97], [0.42, 0.93], [0.55, 0.78], [0.72, 0.4], [0.87, 0.12], [1, 0]]) g.addColorStop(t, old() ? `rgba(70,40,16,${a * 0.9})` : `rgba(20,17,15,${a})`);
      ctx.fillStyle = g; ctx.fillRect(-2, -2, 4, 4); ctx.restore();
    }
  }
  // Each part shines with the average level of its skills; rusty ones count half.
  async function lightBody() {
    const me = ++turn, fig = figure(), B = fig.box;
    const img = (images[state.figure] ??= Object.assign(new Image(), { src: fig.image }));
    await img.decode(); if (me !== turn) return;
    const W = img.naturalWidth, H = img.naturalHeight, k = W / B.w, [lit, l] = canvas(W, H), [done, c] = canvas(W, H);
    const powers = REGIONS.map((r) => members[r.id].reduce((t, s) => t + get(s.id).level * (rusted(s.id) ? 0.5 : 1), 0) / (members[r.id].length * 5));
    if (old()) { // what you don't know is a pale sketch; what you know is inked and heightened with chalk
      const ink = (inks[state.figure] ??= takeInk(img)), alive = REGIONS.map((r, i) => [lamp(r.id), powers[i]]).filter((x) => x[1]);
      const zones = alive.map((x) => x[0]), force = (from, by) => alive.map((x) => Math.min(1, from + x[1] * by));
      c.globalAlpha = 0.34; c.drawImage(ink.chalk, 0, 0); c.globalAlpha = 0.72; c.drawImage(ink.sepia, 0, 0); c.globalAlpha = 1;
      if (alive.length) { c.drawImage(within(zones, B, k, force(0.12, 0.9), 1.5, ink.chalk), 0, 0); c.drawImage(within(zones, B, k, force(0.35, 1.3), 1.5, ink.sepia), 0, 0); }
    } else {
    REGIONS.forEach((r, i) => { if (powers[i]) beam(l, lamp(r.id), B, k, Math.min(1, 0.25 + powers[i] * 1.3), 1.5); });
    l.globalCompositeOperation = "source-in"; l.drawImage(img, 0, 0);
    l.globalCompositeOperation = "source-atop"; l.fillStyle = "rgba(211,169,76,.18)"; l.fillRect(0, 0, W, H);
    c.drawImage(img, 0, 0); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(20,17,15,.4)"; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = "source-over"; c.drawImage(lit, 0, 0);
    }
    if (state.cover) shade(c, B, k);
    whole = done; picture = img;
    sharp = 0; shot = false; place(); repaint();
  }
  // The engraving is far bigger than the screen, and shrinking it on the fly makes its hatching flicker.
  // So the canvases on screen hold a copy close to the size in use, redone when the zoom needs a bigger one.
  let sharp = 0, later = 0, small = {};
  const soon = () => { clearTimeout(later); if (sharp) later = setTimeout(sharpen, 160); else sharpen(); }; // never in the middle of a zoom
  function sharpen() {
    if (!whole) return;
    const need = (figure().box.w * cam.k * Math.min(2, devicePixelRatio || 1)) / whole.width, size = [0.32, 0.5, 0.75].find((s) => s >= need) ?? 1;
    if (size === sharp) return;
    sharp = size;
    const w = Math.round(whole.width * size), hh = Math.round(whole.height * size), b = $("body").getContext("2d");
    for (const x of [$("body"), $("glow")]) { x.width = w; x.height = hh; }
    const copy = (from) => { const [t, x] = canvas(w, hh); x.drawImage(from, 0, 0, w, hh); return t; }, ink = old() && inks[state.figure];
    small = ink ? { chalk: copy(ink.chalk), blush: copy(ink.blush), sanguine: copy(ink.sanguine) } : { picture: copy(picture) };
    b.imageSmoothingQuality = "high"; b.drawImage(whole, 0, 0, w, hh);
    seat(); if (region) light(region, 0);
  }
  function light(id, ms = 260) { // the active part, at full light
    const glow = $("glow"); if (!(old() ? small.chalk : small.picture)) return; // just changed: sharpen() calls again
    glow.getAnimations().forEach((a) => a.cancel());
    glow.classList.toggle("on", !!id); if (!id) return;
    const g = glow.getContext("2d"), B = figure().box, k = glow.width / B.w;
    g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, glow.width, glow.height);
    if (old()) { // red chalk, as in Leonardo's studies
      const z = lamp(id); for (const [layer, alpha] of [["chalk", 0.75], ["blush", 0.42], ["sanguine", 1], ["sanguine", 0.6]]) g.drawImage(within(z, B, k, alpha, 1.55, small[layer]), 0, 0);
    } else {
      beam(g, lamp(id), B, k, 1, 1.55);
      g.globalCompositeOperation = "source-in"; g.drawImage(small.picture, 0, 0);
      g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,205,110,.22)"; g.fillRect(0, 0, glow.width, glow.height);
    }
    if (state.cover) shade(g, B, k);
    if (ms && !calm.matches) glow.animate([{ opacity: 0 }, { opacity: 1 }], ms);
  }

  // ------------------------------------------------------------------ camera
  let cam = { x: 0, y: 0, k: 1 }, flight = 0, dirty = false, size = { w: 0, h: 0 };
  const narrow = () => size.w < 760, lines = $("lines"), pen = lines.getContext("2d"), ground = $("plane").getContext("2d");
  function seat() { // puts the engraving in its place, whatever the size of the copy
    const B = figure().box, body = $("body");
    for (const c of [body, $("glow")]) c.style.transform = `translate(${cam.x + B.x * cam.k}px, ${cam.y + B.y * cam.k}px) scale(${(B.w * cam.k) / (body.width || 1)})`;
  }
  const TILE = 1400; // the grain of the paper repeats every 1400 units
  let stale = true, shot = false; // the open plane is painted again only when the camera or what is known changes
  const tab = () => 1 / Math.min(0.62, Math.max(0.17, cam.k)); // the signs keep their size on screen
  function place() {
    stale = true;
    const P = page(), off = cam.k < plane.far() || cam.x + (P.x + P.w + 420) * cam.k < 0 || cam.x + (P.x - 420) * cam.k > size.w || cam.y + (P.y + P.h + 320) * cam.k < 0 || cam.y + (P.y - 320) * cam.k > size.h;
    stage.classList.toggle("far", off); $("mini").classList.toggle("off", cam.k < 0.085 || outside?.kind === "field" || filters?.isOpen() === true); document.body.classList.toggle("night", old() && plane.night((size.w / 2 - cam.x) / cam.k, (30 - cam.y) / cam.k));
    if (off) return; // the plate is out of sight, or so small that the plane paints it
    soon(); seat();
    view.setAttribute("transform", `translate(${cam.x} ${cam.y}) scale(${cam.k})`);
    if (old()) $("sheet").style.transform = `translate(${cam.x + SHEET.x * cam.k}px, ${cam.y + SHEET.y * cam.k}px) scale(${cam.k})`;
    stage.style.setProperty("--ls", tidy(Math.min(1.24, Math.max(0.7, 0.5 / cam.k)))); stage.style.setProperty("--tab", tab().toFixed(3));
    svg.classList.toggle("near", cam.k > 0.82); svg.classList.toggle("wide", !narrow());
  }
  function snapshot() { // the plate as one picture, for when it is seen from far away
    if (!whole || (old() && !ready)) return; shot = true;
    const s = 0.5, P = page(), F = old() ? SHEET : { x: P.x - 40, y: P.y - 40, w: P.w + 80, h: P.h + 80 }, [c, x] = canvas(F.w * s, F.h * s), B = figure().box;
    if (old()) x.drawImage($("sheet"), 0, 0, c.width, c.height); else { x.fillStyle = INK; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = FAINT; x.lineWidth = 4; x.strokeRect(2, 2, c.width - 4, c.height - 4); }
    x.drawImage(whole, (B.x - F.x) * s, (B.y - F.y) * s, B.w * s, B.h * s); paintLines(x, { x: -F.x * s, y: -F.y * s, k: s, dpr: 1 }, {});
    for (const k of SKILLS) { const [px, py] = at(k.id), v = get(k.id).level; x.globalAlpha = lost(k.id) ? 0.2 : 1; x.beginPath(); x.arc(px, py, v ? 15 + v * 3 : 12, 0, TAU); x.fillStyle = v ? tone(k.id) : INK; x.fill(); if (!v) { x.strokeStyle = FAINT; x.lineWidth = 5; x.stroke(); } }
    x.globalAlpha = 1; plane.setPlate({ picture: c, x: F.x, y: F.y, w: F.w, h: F.h });
  }
  const apply = () => { place(); repaint(); };
  // One loop paints the lines: only when something changed, or while a connection pulses or a branch grows.
  function repaint() { if (!dirty) { dirty = true; requestAnimationFrame(frame); } }
  let grown = 0;
  const fill = (c, dpr) => { const w = Math.round(size.w * dpr), hh = Math.round(size.h * dpr); if (c.width !== w || c.height !== hh) { c.width = w; c.height = hh; c.style.width = size.w + "px"; c.style.height = size.h + "px"; } };
  const sight = () => { const id = outside?.kind === "leaf" ? outside.id : null, over = id ?? glance; return { hover: glance, chosen: id, near: over ? new Map(ties[over].map(([o, c]) => [o, c.why])) : null, field: aimed ?? (outside && outside.kind !== "leaf" ? outside.id : null), trail, ray }; };
  function frame(now) {
    dirty = false;
    const grow = region ? (calm.matches ? 1 : Math.min(1, (now - grown) / 620)) : 1, asked = hover ?? selected, dpr = Math.min(2, devicePixelRatio || 1), moving = plane.busy(now), off = stage.classList.contains("far");
    if (stale || moving) { stale = false; if (!shot && cam.k < plane.far()) snapshot(); fill($("plane"), dpr); plane.paint(ground, cam, size.w, size.h, dpr, sight(), now); if (!$("back").hidden && !narrow()) plane.small($("mini"), cam, size.w, size.h, trail); }
    fill(lines, dpr); pen.setTransform(1, 0, 0, 1, 0, 0);
    if (!off) { pen.clearRect(0, 0, lines.width, lines.height); paintLines(pen, { ...cam, dpr }, { region, grow: 1 - (1 - grow) ** 2, skill: asked, time: now, open: true }); }
    if (grow < 1 || moving || (asked && !off && !calm.matches)) repaint();
  }
  function fly(to, ms = 520) {
    cancelAnimationFrame(flight);
    if (calm.matches || !ms) { cam = to; apply(); return Promise.resolve(true); }
    const from = { ...cam }, t0 = performance.now(), mid = (c) => [(size.w / 2 - c.x) / c.k, (size.h / 2 - c.y) / c.k], a = mid(from), b = mid(to), gap = apart(a, b), low = Math.min(from.k, to.k), far = gap * low > size.w * 1.2 || Math.max(from.k, to.k) / low > 2.4;
    if (far) ms = Math.max(ms, 1100); const top = Math.min(low, Math.max(0.06, Math.min(size.w, size.h) / (gap * 1.4 + 1))), dip = Math.log(top / low), la = Math.log(from.k), lb = Math.log(to.k); // a long trip rises a little, so the eye knows where it goes
    return new Promise((done) => {
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - t0) / ms));
        if (far) { const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, k = Math.exp(la + (lb - la) * e + dip * Math.sin(Math.PI * e)); cam = { k, x: size.w / 2 - (a[0] + (b[0] - a[0]) * e) * k, y: size.h / 2 - (a[1] + (b[1] - a[1]) * e) * k }; if (t === 1) cam = { ...to }; }
        else { const e = 1 - (1 - t) ** 3; for (const k in cam) cam[k] = from[k] + (to[k] - from[k]) * e; }
        apply(); if (t < 1) flight = requestAnimationFrame(step); else done(true);
      };
      flight = requestAnimationFrame(step);
    });
  }
  const room = () => { const open = !!document.querySelector("aside.open"); return { w: size.w - (open && !narrow() ? 390 : 0), h: size.h * (open && narrow() ? 0.42 : 1) }; };
  function fit(x, y, w, hh, most = 1.15, least = 0) { const r = room(), k = Math.min(most, Math.max(least, Math.min(r.w / w, r.h / hh))); return { k, x: r.w / 2 - (x + w / 2) * k, y: r.h / 2 - (y + hh / 2) * k }; }
  function below([x0, y0, x1, y1], most) { const r = room(), top = narrow() ? 50 : 70, k = Math.min(most, r.w / (x1 - x0), (r.h - top) / (y1 - y0)); return { k, x: r.w / 2 - ((x0 + x1) / 2) * k, y: top + (r.h - top) / 2 - ((y0 + y1) / 2) * k }; } // the header stays off it
  const home = () => { // with nothing open, there is room around the plate for the signs of the branches
    if (narrow()) return fit(1300, -90, 1140, WORLD.h + 90); const P = page(); if (document.querySelector("aside.open")) return fit(P.x, P.y, P.w, P.h);
    const top = 136, low = 46, k = Math.min((size.w - 250) / P.w, (size.h - top - low) / P.h); return { k, x: size.w / 2 - (P.x + P.w / 2) * k, y: top + (size.h - top - low) / 2 - (P.y + P.h / 2) * k };
  };
  function goRegion(id) {
    const pts = [...members[id].map((s) => at(s.id)), HUBS[id], figure().anchors[id]], xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = Math.min(...xs) - 120, y = Math.min(...ys) - 110;
    away(true);
    const w = Math.max(...xs) + 120 - x, hh = Math.max(...ys) + 150 - y;
    if (!narrow()) return fly(fit(x, y, w, hh));
    const [hx] = HUBS[id], r = room(), k = 0.42; // on a phone, start at the name and drag from there
    fly({ k, x: r.w * (hx < WORLD.w / 2 ? 0.8 : 0.2) - hx * k, y: r.h / 2 - (y + hh / 2) * k });
  }
  const away = (on) => { $("back").hidden = !on; document.body.classList.toggle("away", on); };
  $("back").onclick = () => { close(); activate(null); away(false); trail = null; fly(home()); };
  const sky = () => { return below([plane.WHOLE[0] - 700, plane.WHOLE[1], plane.WHOLE[2] + 700, plane.WHOLE[3] + PLANE.RX * 0.045], 1); }, least = () => Math.min(home().k, sky().k) * 0.8;
  function zoom(factor, px, py) {
    cancelAnimationFrame(flight);
    const k = Math.min(3, Math.max(least(), cam.k * factor)), r = k / cam.k;
    cam = { k, x: px - (px - cam.x) * r, y: py - (py - cam.y) * r }; away(Math.abs(k / home().k - 1) > 0.05 || !$("back").hidden); apply();
  }

  // ------------------------------------------------------------------ the open plane
  // What the panel shows of the branches: { kind: "menu" | "field" | "climb" | "leaf", id }, or null.
  let outside = null, glance = null, aimed = null, trail = null, ray = null; // glance and aimed: the skill and the ascension under the mouse; ray: the branch whose sign or row is
  function shine(id) { if (id === ray) return; ray = id; stale = true; if (!region) light(id ? exits.find(({ f }) => f.id === id).part : null); repaint(); }
  const plane = makePlane({ repaint: () => { stale = true; repaint(); }, old, known, rusted, master, levelText: (id) => levelText(id), testsOf: (id) => passedTests(get(id)), level: (id) => get(id).level, dim: (id) => sieve.on && !sieve.pass.has(id), risen: (id) => ascent(id).lit, about: (id) => branches.about(id), wider: () => wider, veins: () => exits, calm: () => calm.matches });
  const branches = makeBranches({ h, get, known, rusted, master, skillOf, ties, ascent, setTests: (id, tests, key) => setTests(id, tests, undefined, key), levelText: (id) => levelText(id), regionName: (id) => regionOf[id].name, figure: () => state.figure, reason: (v) => reason(v), select: (id) => select(id), visit, shine, close, mark, image: branchImage,
    when: (id, text) => { state.skills[id].when = text; persist(); }, part: (text, kind, id) => h("button", { className: "part", textContent: text, onclick: () => visit(kind, id, false) }) });
  const showing = (key) => branches.draw($("panel"), outside, key);
  function aim(kind, id) { // where the camera goes for each page of the panel
    if (kind === "menu" || kind === "guide") return sky(); const f = plane.field(id); if (kind === "field") return below(f.view, 0.6);
    if (kind === "climb") { const [x, y, w, hh] = f.box; return below([x - 700, y - 250, x + w + 700, y + hh + 330], 0.6); }
    const n = plane.leafAt(id), r = room(), k = cam.k > 0.42 && cam.k < 1.4 ? cam.k : 0.62; return { k, x: r.w / 2 - n.x * k, y: r.h / 2 - n.y * k };
  }
  function visit(kind, id, move = true) {
    const inside = $("panel").contains(document.activeElement) || document.activeElement?.closest?.(".sign, #where"); if (selected) close(); quiz.close(true); filters.close(true); ask(null); clearTimeout(timer); activate(null);
    if (BRANCHES[id] && sieve.on && !LEAVES.some((l) => l.field === id && sieve.pass.has(l.id))) { free(); change(); } // a filter that would leave the whole branch blank ends here
    ray = null; outside = { kind, id }; $("panel").classList.add("open"); showing(); $("panel").scrollTop = 0; if (inside) $("panel").querySelector(".close").focus({ preventScroll: true });
    trail = null; away(true); if (move) fly(aim(kind, id), 700); else apply();
  }
  function follow(id) { // from the frame of the plate to the ascension, along the branch
    if (selected || outside) close(); ask(null); activate(null); trail = id; away(true); if (calm.matches) return visit("field", id);
    const [ex, ey] = plane.along(id, 0), k0 = Math.max(0.3, Math.min(0.5, cam.k)), mine = ++trip;
    fly({ k: k0, x: size.w / 2 - ex * k0, y: size.h / 2 - ey * k0 }, 500).then(() => {
      if (mine !== trip) return; const t0 = performance.now(), ms = 1500 + plane.field(id).total * 0.22;
      const go = (now) => { const t = Math.min(1, (now - t0) / ms), [x, y] = plane.along(id, t * t * (3 - 2 * t)); cam = { k: k0, x: size.w / 2 - x * k0, y: size.h / 2 - y * k0 }; apply(); if (t < 1) flight = requestAnimationFrame(go); else visit("field", id); };
      flight = requestAnimationFrame(go);
    });
  }
  let trip = 0; // a click, a drag or the wheel ends the trip under way
  function mark(id, what, key) { // a test, a feat or its rust. The stars appear first and then, if it was the last thing missing, the ascension
    const { tests: _, ...v } = get(id), was = master(id), tests = what.tests ?? passedTests(get(id)), feats = what.feats ?? doneFeats(v), next = { ...v, ...scored(tests), unsure: false, rusty: tests.length > 0 && (what.rusty ?? !!v.rusty), why: v.why ?? "" };
    if (feats.length) Object.assign(next, { feats, when: v.when ?? "" }); else { delete next.feats; delete next.when; } if (tests.length || feats.length || base.skills[id]) state.skills[id] = next; else delete state.skills[id]; // what the built-in profile has stays, at zero, or it would come back
    persist(); const top = !was && master(id); if (top) hint(T.plane.mastered(skillOf(id).name));
    if (byId[id]) { refresh(); if (selected === id) panel(key); if (top && !calm.matches) parts[id].g.querySelectorAll(".crown path").forEach((p, i) => p.animate([{ transform: "scale(0)" }, { transform: "scale(1.9)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 420, delay: 200 + i * 160, fill: "backwards", easing: "ease-out" })); return; }
    if (top) plane.pop(id); sift(); survey(); $("plate2").textContent = summary(); filters?.draw(); if (outside) showing(key); repaint();
  }
  $("open").onclick = () => { trip++; close(); activate(null); trail = null; away(true); fly(sky(), 1300); };
  $("branches").onclick = () => { trip++; visit("menu"); }; $("guide").onclick = () => { trip++; $("options").parentNode.removeAttribute("open"); visit("guide"); };
  const jump = (e) => { const b = $("mini").getBoundingClientRect(), [x, y] = plane.spotOn((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); trip++; cancelAnimationFrame(flight); cam = { k: cam.k, x: size.w / 2 - x * cam.k, y: size.h / 2 - y * cam.k }; apply(); };
  $("mini").onpointerdown = (e) => { $("mini").setPointerCapture(e.pointerId); jump(e); }; $("mini").onpointermove = (e) => { if (e.buttons) jump(e); };
  async function branchImage(id) { // a whole branch with its names, whatever is on screen
    const [x0, y0, x1, y1] = plane.field(id).view, k = 0.42, [c, x] = canvas((x1 - x0) * k, (y1 - y0) * k); plane.paint(x, { k, x: -x0 * k, y: -y0 * k }, c.width, c.height, 1, {}); stale = true; repaint();
    download(await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.9)), `homo-discens-${slug()}-${id}.jpg`);
  }

  // ------------------------------------------------------------------ what is active
  let region = null, hover = null, selected = null, timer = 0, candidate;
  function activate(id) {
    if (id === region) return;
    if (region) { heads[region].classList.remove("live"); for (const s of members[region]) { parts[s.id].g.classList.remove("show"); parts[s.id].g.setAttribute("tabindex", -1); } }
    region = id; grown = performance.now(); if (hover && byId[hover].region !== id) ask(null);
    stage.classList.toggle("focus", !!id);
    if (id) { heads[id].classList.add("live"); for (const s of members[id]) { parts[s.id].g.classList.add("show"); if (!parts[s.id].g.classList.contains("off")) parts[s.id].g.setAttribute("tabindex", 0); } }
    light(id); if (selected) relate(selected); repaint();
  }
  // Shows the connections of a skill: its partners open wherever they are, with the reason under the name.
  function relate(id) {
    for (const s in parts) { const g = parts[s].g; if (g.classList.contains("kin")) { g.classList.remove("kin"); if (byId[s].region !== region) g.classList.remove("show"); } }
    stage.classList.toggle("asked", !!id);
    if (id) for (const s of [id, ...kin[id].map((x) => x[0])]) parts[s].g.classList.add("kin", "show");
    subs(id);
  }
  function subs(id = hover ?? selected) {
    const why = Object.fromEntries(id ? kin[id] : []);
    for (const s in parts) { const n = parts[s].sub; n.textContent = why[s]?.why ?? note(s); n.classList.toggle("why", s in why); }
  }
  function ask(id) { if (id === hover) return; hover = id; relate(id ?? selected); repaint(); }

  const has = (id, name) => parts[id].g.classList.contains(name), gone = (id) => has(id, "off") && !has(id, "kin");
  const world = (e) => [(e.clientX - cam.x) / cam.k, (e.clientY - cam.y) / cam.k];
  function under([x, y]) { // which skill and which part are under this point
    let skill = null, best = 1; // with a part open, the closed skills around it answer only right on top
    for (const s of SKILLS) { if (gone(s.id)) continue; const p = at(s.id), d = Math.hypot(p[0] - x, p[1] - y) / (region && s.region !== region ? 20 : Math.max(48, 15 / cam.k)); if (d < best) { best = d; skill = s.id; } }
    if (skill) return { skill, region: byId[skill].region };
    let part = null, close = 1.12;
    for (const r of REGIONS) {
      for (const [zx, zy, zr] of figure().zones[r.id]) { const d = Math.hypot(zx - x, zy - y) / zr; if (d < close) { close = d; part = r.id; } }
      if (Math.abs(HUBS[r.id][0] - x) < 100 && Math.abs(HUBS[r.id][1] - 20 - y) < 52) return { region: r.id };
    }
    return { region: part };
  }
  // Moving from the body to the skills crosses other parts, so a new part waits a moment before taking over.
  function point(e) {
    const p = world(e), sign = e.target.closest?.(".sign"), out = sign ? {} : plane.under(...p, cam.k), was = glance + "/" + aimed; shine(sign?.dataset.field ?? null); glance = out?.leaf ?? null; aimed = out?.field ?? null; if (glance + "/" + aimed !== was) { stale = true; repaint(); }
    if (out) { stage.classList.toggle("over", !!(out.leaf || out.field || out.body)); ask(null); candidate = undefined; clearTimeout(timer); if (region && !selected) timer = setTimeout(() => activate(null), 500); return; }
    const u = under(p), shown = u.skill && (has(u.skill, "show") || (has(u.skill, "hit") && !region));
    stage.classList.toggle("over", !!u.region);
    ask(shown ? u.skill : null);
    let next = shown ? region ?? u.region : u.region, wait = region ? 230 : 40;
    if (!next && region) { // empty space: keep the branch open while the mouse is around it
      const pts = [...members[region].map((s) => at(s.id)), HUBS[region], figure().anchors[region]];
      if (pts.some(([x, y]) => Math.hypot(x - p[0], y - p[1]) < 260)) next = region; else wait = 700;
    }
    if (selected && !u.region) next = region;
    if (next === candidate) return;
    candidate = next; clearTimeout(timer); timer = setTimeout(() => activate(next ?? null), next === region ? 0 : wait);
  }

  // ------------------------------------------------------------------ mouse, fingers and keyboard
  const fingers = new Map(); let moved = 0;
  addEventListener("pointerdown", (e) => { if (!e.target.closest("details")) document.querySelector("details[open]")?.removeAttribute("open"); });
  stage.addEventListener("wheel", (e) => { e.preventDefault(); trip++; zoom(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY); }, { passive: false });
  stage.addEventListener("pointerdown", (e) => { fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; cancelAnimationFrame(flight); trip++; });
  stage.addEventListener("pointermove", (e) => { stopIntro(); if (!fingers.size && e.pointerType === "mouse") point(e); });
  stage.addEventListener("pointerleave", (e) => { if (e.pointerType !== "mouse" || fingers.size) return; ask(null); shine(null); candidate = undefined; clearTimeout(timer); if (quiz.isOpen()) timer = setTimeout(() => activate(topic), 200); /* back to the question */ else if (!selected && $("back").hidden) timer = setTimeout(() => activate(null), 500); });
  addEventListener("pointermove", (e) => {
    const was = fingers.get(e.pointerId); if (!was) return;
    const now = [e.clientX, e.clientY];
    if (fingers.size === 2) {
      const other = [...fingers].find(([id]) => id !== e.pointerId)[1], d = (p) => Math.hypot(p[0] - other[0], p[1] - other[1]);
      zoom(d(now) / (d(was) || 1), (now[0] + other[0]) / 2, (now[1] + other[1]) / 2); moved = 99;
    } else { moved += Math.hypot(now[0] - was[0], now[1] - was[1]); if (moved > 6) { cam.x += now[0] - was[0]; cam.y += now[1] - was[1]; stage.classList.add("drag"); away(true); apply(); } }
    fingers.set(e.pointerId, now);
  });
  for (const ev of ["pointerup", "pointercancel"]) addEventListener(ev, (e) => { fingers.delete(e.pointerId); stage.classList.remove("drag"); });
  stage.addEventListener("click", (e) => {
    if (moved > 6) return;
    stopIntro(); clearTimeout(timer); candidate = undefined;
    const sign = e.target.closest?.(".sign"); if (sign) return follow(sign.dataset.field);
    const p = world(e), out = plane.under(...p, cam.k);
    if (out) return out.leaf ? visit("leaf", out.leaf, cam.k < 0.42 || narrow()) : out.field ? visit(written(out.field) ? "climb" : "field", out.field, cam.k < 0.12) : out.body ? $("back").click() : close();
    const u = under(p);
    if (u.skill && (has(u.skill, "show") || has(u.skill, "hit") || svg.classList.contains("near"))) return select(u.skill);
    close(); if (!u.region) return $("back").click();
    activate(u.region); goRegion(u.region);
  });
  svg.addEventListener("focusin", (e) => {
    if (!e.target.matches(":focus-visible")) return;
    const g = e.target.closest("[data-region]"), n = e.target.closest("[data-id]"); stopIntro();
    { const sign = e.target.closest(".sign"); shine(sign?.dataset.field ?? null); if (sign) return ask(null); }
    if (g) { ask(null); activate(g.dataset.region); } else if (n) ask(n.dataset.id);
  });
  svg.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const g = e.target.closest("[data-region]"), n = e.target.closest("[data-id]"), sign = e.target.closest(".sign"); e.preventDefault(); if (sign) return visit("field", sign.dataset.field);
    if (n) { select(n.dataset.id); $("panel").querySelector("button").focus(); } else if (g) { activate(g.dataset.region); goRegion(g.dataset.region); const first = members[region].find((s) => !gone(s.id)); if (first) parts[first.id].g.focus({ preventScroll: true }); }
  });
  addEventListener("keydown", (e) => {
    const go = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (e.target.closest?.("input, textarea, select, aside") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (go) { trip++; cancelAnimationFrame(flight); cam = { ...cam, x: cam.x + go[0] * 90, y: cam.y + go[1] * 90 }; away(true); apply(); e.preventDefault(); } else if (e.key === "+" || e.key === "-") { trip++; zoom(e.key === "+" ? 1.25 : 0.8, room().w / 2, size.h / 2); }
  });
  addEventListener("keydown", (e) => { if (e.key !== "Escape") return; trip++; if (outside) close(); else if (selected) { const n = parts[selected].g; close(); n.focus({ preventScroll: true }); } else if (quiz.isOpen()) quiz.close(); else if (filters.isOpen()) filters.close(); else $("back").click(); });

  // ------------------------------------------------------------------ panel
  function select(id) {
    if (LEAF[id]) return visit("leaf", id); const jumped = !!outside; if (outside) close();
    if (selected) parts[selected].g.classList.remove("sel");
    selected = id; hover = null; parts[id].g.classList.add("sel"); activate(byId[id].region); relate(id);
    panel(); $("panel").classList.add("open"); repaint();
    const [x, y] = at(id), r = room(), sx = x * cam.k + cam.x, sy = y * cam.k + cam.y, k = narrow() ? Math.max(cam.k, 0.55) : cam.k; // move only if the panel covers it
    if (jumped && !narrow()) { away(true); fly({ k: 0.62, x: r.w / 2 - x * 0.62, y: r.h / 2 - y * 0.62 }, 700); }
    else if (narrow()) fly({ k, x: r.w / 2 - x * k, y: r.h / 2 - y * k });
    else if (sx > r.w - 110 || sx < 80 || sy < 90 || sy > r.h - 90) { away(true); fly({ k, x: cam.x + Math.min(0, r.w - 160 - sx) + Math.max(0, 130 - sx), y: cam.y + Math.max(0, 130 - sy) + Math.min(0, r.h - 130 - sy) }); }
  }
  function close() {
    if (outside) { outside = null; stale = true; $("panel").classList.remove("open"); repaint(); }
    if (!selected) return;
    parts[selected].g.classList.remove("sel"); selected = null; $("panel").classList.remove("open"); relate(null); repaint();
  }
  function panel(key) { // key: the box that keeps the focus
    const s = byId[selected], v = get(s.id), rusty = rusted(s.id), p = $("panel"), able = s.feats?.length > 0;
    p.classList.toggle("rusty-on", rusty);
    const links = [...kin[s.id]].sort((a, b) => get(b[0]).level - get(a[0]).level).map(([o, { why }]) =>
      h("li", {}, h("button", { className: rusted(o) ? "rusty" : known(o) ? "on" : "", onclick: () => select(o) }, h("i"), h("b", { textContent: byId[o].name }), h("span", { textContent: `${why[0].toUpperCase()}${why.slice(1)}. ${regionOf[byId[o].region].name}` }))));
    const x = h("button", { className: "close", textContent: "×", onclick: close }); x.setAttribute("aria-label", T.ui.close);
    p.replaceChildren(...[x,
      h("p", { className: "part", textContent: `${regionOf[s.region].name}. ${regionOf[s.region].motto}` }), h("h2", { textContent: s.name }),
      h("p", { className: "level" + (rusty ? " rusty" : v.level ? "" : " off"), textContent: levelText(s.id) + (v.level && !master(s.id) ? `. ${T.ui.ofFive(v.level)}` : "") }, master(s.id) && branches.stars(3, "stars")),
      s.rank && h("p", { className: "dim", textContent: T.plane.ranks[s.rank - 1] }), v.why && reason(v),
      ...branches.tests(s.id), ...(able ? branches.feats(s.id, T.plane.rareHere) : []), WAITING.includes(s.id) && h("p", { className: "dim", textContent: T.plane.waits }),
      v.level > 0 && h("button", { className: "btn", textContent: rusty ? T.ui.again : T.ui.dropped, onclick: () => mark(s.id, { rusty: !rusty }) }),
      (links.length > 0 || isOwn(s.id)) && h("h3", { className: "gap", textContent: T.ui.linkedTo }), h("ul", { className: "kin-list" }, ...links), ...branches.inPlate(s.id), ...(isOwn(s.id) ? ownTools(s) : [])].filter(Boolean)); if (key) p.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
  }
  const reason = (v) => { const n = h("p", { className: "why" + (v.unsure ? " unsure" : ""), textContent: v.why }); n.dataset.note = T.ui.unsure; return n; };
  function ownTools(s) { // an own skill can be connected by hand and removed
    const mine = state.own.find((o) => o.id === s.id), field = h("input", { className: "field", placeholder: T.ui.linkWith }), names = h("datalist", { id: "names" }, ...SKILLS.filter((o) => o !== s).map((o) => h("option", { value: o.name })));
    field.setAttribute("list", "names"); field.setAttribute("aria-label", field.placeholder);
    field.onchange = () => { const o = findSkill(field.value, SKILLS); if (!o || o === s.id) return void (field.value = ""); mine.links.push(o); rebuild(); select(s.id); };
    return [field, names, h("button", { className: "link", textContent: T.ui.remove, onclick: () => { close(); state.own = state.own.filter((o) => o !== mine); delete state.skills[s.id]; rebuild(); } })];
  }
  function setTests(id, tests, rusty = !!get(id).rusty, key = null) {
    const up = byId[id] && tests.length > get(id).level, was = master(id); mark(id, { tests, rusty }, key);
    if (up && was === master(id) && !calm.matches) parts[id].g.querySelector(".halo").animate([{ stroke: GOLD, transform: "scale(.9)", opacity: 1 }, { stroke: GOLD, transform: "scale(2)", opacity: 0 }], { duration: 650, easing: "ease-out" });
  }

  // ------------------------------------------------------------------ files
  const download = (blob, name) => { const a = h("a", { href: URL.createObjectURL(blob), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  const slug = () => (state.name || T.ui.file).normalize("NFD").replace(/[^\w]+/g, "-").toLowerCase();
  $("name").value = state.name;
  $("name").oninput = (e) => { state.name = e.target.value.trim(); persist(); refresh(); };
  $("save").onclick = () => download(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }), `homo-discens-${slug()}.json`);
  $("load").onclick = () => $("file").click();
  $("file").onchange = async (e) => {
    const file = e.target.files[0]; e.target.value = ""; if (!file) return;
    try { const d = JSON.parse(await file.text()); if (!d.skills) throw 0; state = clean(d); } catch { return alert(T.ui.badFile); }
    $("name").value = state.name; persist(); close(); quiz.close(); free(); activate(null); dress(); redo(); persist();
  };
  $("png").onclick = $("png2").onclick = async () => download(await poster(), `homo-discens-${slug()}.jpg`);

  async function poster(scale = 1.25) { // the whole plate with every skill open, whatever is on screen
    const { x, y, w, h: hh } = page(), [c, ctx] = canvas(w * scale, hh * scale), B = figure().box, hide = state.pelvis ? undefined : "pelvis";
    ctx.fillStyle = INK; ctx.fillRect(0, 0, c.width, c.height);
    if (old()) {
      const tile = new Image(); tile.src = PAPER; await tile.decode();
      const s = (TILE * scale) / tile.width; ctx.scale(s, s); ctx.fillStyle = ctx.createPattern(tile, "repeat"); ctx.fillRect(0, 0, c.width / s, c.height / s);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage($("sheet"), 0, 0, c.width, c.height);
    }
    ctx.drawImage(whole, (B.x - x) * scale, (B.y - y) * scale, B.w * scale, B.h * scale);
    paintLines(ctx, { x: -x * scale, y: -y * scale, k: scale, dpr: 1 }, { hide });
    const ls = tidy(0.94), copy = svg.cloneNode(true); place(); // place() puts back what is on screen
    for (const [k, v] of Object.entries({ xmlns: NS, viewBox: `${x} ${y} ${w} ${hh}`, width: c.width, height: c.height, class: "near wide print", "data-theme": state.sheet })) copy.setAttribute(k, v);
    copy.style.setProperty("--ls", ls); copy.firstChild.removeAttribute("transform");
    copy.querySelectorAll(".sign").forEach((n) => n.remove());
    copy.querySelectorAll(".sel, .kin, .show, .live").forEach((n) => n.classList.remove("sel", "kin", "show", "live"));
    for (const n of copy.querySelectorAll("[data-id]")) { const t = n.querySelector(".sub"); t.textContent = note(n.dataset.id); t.classList.remove("why"); }
    copy.querySelector("#credit2").textContent += `. ${T.ui.yours} crislottz.github.io/homo-discens`;
    if (hide) { // private unless the person says otherwise
      copy.querySelector(`[data-region="${hide}"]`).remove(); copy.querySelector(`[data-root="${hide}"]`).remove(); for (const s of members[hide]) copy.querySelector(`[data-id="${s.id}"]`).remove();
      copy.querySelector("#plate2").textContent = summary(hide);
    }
    const css = el("style"); css.textContent = [...document.querySelectorAll("style")].map((s) => s.textContent).join("\n") + ".med{transition:none!important}"; copy.prepend(css);
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copy)); await img.decode();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(img, 0, 0);
    return new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.9)); // the grain of the paper makes a PNG five times bigger
  }

  // ------------------------------------------------------------------ language and figure
  // Changing either writes every text again; what the person marked stays as it is.
  function label() { // the texts that are in index.html
    document.documentElement.lang = TONGUE;
    for (const n of document.querySelectorAll("[data-t]")) n.textContent = T.ui[n.dataset.t] ?? T.plane[n.dataset.t];
    for (const n of document.querySelectorAll("[data-t-label]")) n.setAttribute("aria-label", T.ui[n.dataset.tLabel] ?? T.plane[n.dataset.tLabel]);
    for (const n of document.querySelectorAll("[data-t-hint]")) n.placeholder = T.ui[n.dataset.tHint];
    for (const n of document.querySelectorAll("[data-figure]")) n.textContent = FIGURES[n.dataset.figure].name;
    for (const n of document.querySelectorAll("[data-tongue]")) n.setAttribute("aria-pressed", n.dataset.tongue === TONGUE);
    $("views").replaceChildren(...VIEWS.slice(0, 4).map((id) => { const [name, help = ""] = T.views[id], b = h("button", { textContent: name, title: help, onclick: () => { filter.view = id; if (!["se", "oxidadas"].includes(id)) filter.level = 1; change(); filters.draw(); } }); b.dataset.view = id; return b; }));
  }
  function redo() {
    const was = region, page = outside; close(); activate(null); speak(TONGUE, state.figure);
    view.replaceChildren(roots); draw(); label(); sheet(); rebuild(); filters.write(); quiz.write(); if (page) visit(page.kind, page.id, false); else if (was) activate(was);
  }
  function figureTo(name) { if (name === state.figure) return; state.figure = name; redo(); }
  function tongueTo(code) {
    if (code === TONGUE) return; TONGUE = code;
    try { localStorage.setItem(TONGUE_KEY, code); history.replaceState(null, "", location.pathname + location.hash); } catch { /* private mode, or a file opened from disk */ }
    redo();
  }

  // ------------------------------------------------------------------ start
  for (const b of document.querySelectorAll("[data-figure]")) b.onclick = () => figureTo(b.dataset.figure);
  for (const b of document.querySelectorAll("[data-tongue]")) b.onclick = () => tongueTo(b.dataset.tongue);
  for (const b of document.querySelectorAll("[data-sheet]")) b.onclick = () => { state.sheet = b.dataset.sheet; persist(); dress(); signs(); shot = false; if ($("back").hidden) cam = home(); apply(); refresh(); };
  $("pelvis").onchange = (e) => { state.pelvis = e.target.checked; persist(); };
  $("cover").onchange = (e) => { state.cover = e.target.checked; persist(); lightBody(); };
  const measure = () => { size = { w: innerWidth, h: innerHeight }; plane.far(Math.min(0.24, fit(page().x, page().y, page().w, page().h).k * 0.7)); };
  addEventListener("resize", () => { measure(); if ($("back").hidden && !selected) cam = home(); apply(); });

  // Opening: the light goes down the body once, so it is clear that every part answers.
  let intro = 0;
  function stopIntro() { if (intro) { clearInterval(intro); intro = 0; if (!region) light(null); } }
  // While the interview is open the body stays in full height and the camera leans to the side of the part in question.
  function show(id) {
    if (LEAF[id]) id = null; stopIntro(); clearTimeout(timer); topic = id; activate(id); if (!quiz.isOpen()) return;
    const r = room(), P = page(), whole = home(); let to = whole;
    if (id && narrow()) { const k = 0.3, a = figure().anchors[id], b = HUBS[id]; to = { k, x: r.w / 2 - ((a[0] + b[0]) / 2) * k, y: r.h / 2 + 24 - ((a[1] + b[1]) / 2) * k }; }
    else if (id) { const k = Math.max(whole.k, r.h / P.h); to = { k, x: HUBS[id][0] < WORLD.w / 2 ? -P.x * k : r.w - (P.x + P.w) * k, y: r.h / 2 - (P.y + P.h / 2) * k }; }
    if (Math.abs(to.x - goal.x) + Math.abs(to.y - goal.y) > 2 || to.k !== goal.k) fly((goal = to), 700);
  }
  let goal = {}, topic = null;
  let filters = null;
  const change = () => { sift(); $("plate").textContent = heading2(); subs(); apply(); };
  const quiz = makeQuiz({
    h, box: $("quiz"), skillOf, regionOf, everything, visit, rusted, levelText, title, addOwn, rebuild, select, save: persist, state: () => state, levelOf: (id) => get(id).level, testsOf: (id) => passedTests(get(id)),
    set: (id, tests, rusty) => { show(skillOf(id).region ?? null); setTests(id, tests, rusty); }, show, image: () => $("png").click(),
    mainRegion: (ids) => { const n = {}; for (const id of ids) if (byId[id]) n[byId[id].region] = (n[byId[id].region] ?? 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; },
    rename: (v) => { $("name").value = v; state.name = v.trim(); persist(); refresh(); }, figure: figureTo, tongue: tongueTo,
    whole: () => { goal = {}; topic = null; close(); activate(null); away(false); fly(home()); },
  });
  const whole2 = () => { close(); activate(null); away(false); fly(home()); };
  filters = makeFilters({ h, box: $("sieve"), filter: () => filter, change, matches, everything, look: (id) => { away(true); fly(aim("field", id), 700); }, levelText, reach, rusted, known, select, whole: whole2, hasOwn: () => state.own.length > 0 });
  const free = () => Object.assign(filter, NO_FILTER());
  const shut = () => document.querySelector("details[open]")?.removeAttribute("open");
  $("ask").onclick = $("ask2").onclick = () => { shut(); filters.close(); free(); change(); quiz.start(); }; // the interview needs the whole map
  $("filters").onclick = $("filters2").onclick = () => { shut(); quiz.close(); filters.open(); };
  $("seen").onclick = () => { free(); change(); filters.draw(); };
  dress(); measure(); label(); draw(); adopt(); shape(); cam = home(); apply(); refresh();
  if (!everything().some((s) => known(s.id)) && !state.own.length) quiz.start(); // an empty map starts with the questions
  Promise.all(["34px 'IM Fell English'", "20px Meddon"].map((x) => document.fonts.load(x))).finally(() => { // the sheet is drawn once, when its two typefaces are ready
    ready = true; sheet(); signs(); stale = true; repaint();
  });
  Promise.all(["30px 'IM Fell English'", "italic 30px 'IM Fell English'", "30px Alegreya", "700 30px Alegreya", "italic 30px Alegreya", "italic 500 30px Cormorant", "30px 'Alegreya Sans'", "700 30px 'Alegreya Sans'"].map((x) => document.fonts.load(x))).then(plane.prepare).then(place, () => {}); // without the plane the body still works
  if (!calm.matches && !touch.matches) setTimeout(() => {
    const order = ["cerebro", "ojos", "oidos", "boca", "hombros", "pulmones", "corazon", "brazos", "estomago", "oficios", "destreza", "pelvis", "piernas", "pies"]; let i = 0;
    if (!region) intro = setInterval(() => { if (region || i === order.length) return stopIntro(); light(order[i++], 90); }, 130);
  }, 500);
})();
