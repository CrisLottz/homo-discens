// The background of the open plane: a chart around the body that turns, far from it, into the painted sky of a dome.
// Colours are washed over the paper (multiply), so the grain of the sheet stays under the lapis like plaster under a fresco.
// On the dark sheet there is no paper to wash: the same sky is painted over the black, much darker.
const makeSky = ({ O, RX, RY }) => {
  const HX = RX * 2, HY = RY * 2, FROM = 0.53, TO = 0.76;
  const clamp = (t) => Math.min(1, Math.max(0, t)), ease = (t) => ((t = clamp(t)), t * t * (3 - 2 * t));
  const rho = (x, y) => Math.hypot((x - O[0]) / RX, (y - O[1]) / RY), at = (x, y) => ease((rho(x, y) - FROM) / (TO - FROM)), night = (x, y) => at(x, y) > 0.36; // night: where dark ink stops being readable
  const ring = (a, f) => [O[0] + RX * f * Math.cos(a), O[1] - RY * f * Math.sin(a)];
  const sheet = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };

  // ---- the wash: lapis with its patches, lighter near the horizon
  const PAPER_SKY = { deep: [31, 62, 166], dawn: [118, 172, 255], pale: [74, 122, 226], mix: "multiply", speck: "rgba(30,48,96,.62)" }, BLACK_SKY = { deep: [15, 25, 62], dawn: [30, 42, 86], pale: [30, 50, 110], mix: "source-over", speck: "rgba(168,178,214,.42)" };
  function wash({ deep: DEEP, dawn: DAWN, pale: PALE }) {
    const w = 1200, h = 814, [c, x] = sheet(w, h), d = x.createImageData(w, h), p = d.data, rnd = random("lapis"), G = 64, grid = Array.from({ length: G * G }, rnd);
    const noise = (u, v) => { const i = Math.floor(u), j = Math.floor(v), a = ease(u - i), b = ease(v - j), g = (m, n) => grid[((n % G) + G) % G * G + ((m % G) + G) % G]; return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b; };
    const cloud = (u, v) => noise(u, v) * 0.5 + noise(u * 2.1 + 9, v * 2.1) * 0.27 + noise(u * 4.3, v * 4.3 + 5) * 0.15 + noise(u * 9.1 + 3, v * 9.1) * 0.08;
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
      const X = (k / w - 0.5) * 2 * HX, Y = (j / h - 0.5) * 2 * HY, r = Math.hypot(X / RX, Y / RY), n = cloud(X / 1500, Y / 1500), m = cloud(X / 620 + 40, Y / 620 + 17), far = ease((1.98 - Math.max(Math.abs(X) / RX, Math.abs(Y) / RY)) / 0.2);
      const a = ease((r + (n - 0.5) * 0.17 - FROM) / (TO - FROM)), dawn = (1 - ease((r - 0.6) / 0.42)) * 0.62, dark = (n - 0.5) * 1.15 * far, pale = Math.max(0, m - 0.6) * 1.5 * far * ease((r - 0.7) / 0.2);
      for (let q = 0; q < 3; q++) { let v = DEEP[q]; v += (DAWN[q] - v) * dawn; v *= 1 - Math.max(-0.5, dark) * 0.85; v += (PALE[q] - v) * Math.min(0.6, pale); p[i + q] = v; }
      p[i + 3] = 255 * a;
    }
    x.putImageData(d, 0, 0); return c;
  }

  // ---- a painted star: four long points, four short, gold leaf that time has eaten
  function starSprite(seed, turn, old) {
    const [c, x] = sheet(120, 120), rnd = random(seed); x.translate(60, 60); x.rotate(turn); x.beginPath();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, r = i % 2 ? 11 : i % 4 ? 31 + rnd() * 5 : 50 + rnd() * 8; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath();
    const g = x.createRadialGradient(-12, -14, 2, 0, 0, 58); g.addColorStop(0, old ? "#e6cf92" : "#fbe7a2"); g.addColorStop(0.45, old ? "#c9a85c" : "#e2b64c"); g.addColorStop(1, old ? "#8f7338" : "#b9832a"); x.fillStyle = g; x.fill();
    x.strokeStyle = "rgba(58,34,8,.55)"; x.lineWidth = 2; x.stroke(); x.save(); x.clip(); x.lineWidth = 1.2; x.strokeStyle = "rgba(74,44,10,.4)"; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); x.stroke(); }
    x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 26; i++) { x.globalAlpha = 0.25 + rnd() * 0.5; x.beginPath(); x.arc((rnd() - 0.5) * 100, (rnd() - 0.5) * 100, 0.8 + rnd() * (old ? 4 : 2.4), 0, TAU); x.fill(); } x.restore(); return c;
  }

  // ---- a cloud of the woodcuts: round curls with an outline, a second line inside and hatching below
  function cloudSprite(seed) {
    const [c, x] = sheet(900, 420), rnd = random(seed), puffs = [], n = 7 + Math.floor(rnd() * 3); x.lineCap = "round";
    for (let i = 0; i < n; i++) { const t = i / (n - 1), up = Math.sin(Math.PI * t); puffs.push([90 + t * 720, 300 - up * (90 + rnd() * 60), 58 + up * 46 + rnd() * 22]); if (up > 0.45) puffs.push([110 + t * 690, 318 - up * 20, 62 + rnd() * 24]); }
    x.strokeStyle = "#1d2f5c"; x.lineWidth = 9; for (const [a, b, r] of puffs) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.stroke(); }
    const g = x.createLinearGradient(0, 90, 0, 390); g.addColorStop(0, "#f6ecd0"); g.addColorStop(0.6, "#dcd9cd"); g.addColorStop(1, "#9fb0c9"); x.fillStyle = g; for (const [a, b, r] of puffs) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); }
    x.save(); x.beginPath(); for (const [a, b, r] of puffs) { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU); } x.clip(); x.strokeStyle = "rgba(29,47,92,.75)";
    for (const [a, b, r] of puffs) { x.lineWidth = 3.4; x.beginPath(); x.arc(a, b, r - 3, Math.PI * 1.02, Math.PI * 1.86); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(a + 5, b + 6, r * 0.7, Math.PI * 1.08, Math.PI * 1.7); x.stroke(); x.beginPath(); x.arc(a + 8, b + 10, r * 0.44, Math.PI * 1.1, Math.PI * 1.62); x.stroke(); }
    x.strokeStyle = "rgba(29,47,92,.5)"; x.lineWidth = 1.8; for (let y = 312; y < 410; y += 9) { x.beginPath(); for (let a = 40; a < 870; a += 60 + rnd() * 50) { x.moveTo(a, y); x.quadraticCurveTo(a + 24, y + 5, a + 34 + rnd() * 26, y); } x.stroke(); }
    x.restore(); return c;
  }

  // ---- sun and moon, engraved
  function sunSprite() {
    const [c, x] = sheet(900, 900), ink = "#5a3206"; x.translate(450, 450); x.lineJoin = "round"; x.lineCap = "round";
    const gold = x.createRadialGradient(-50, -60, 30, 0, 0, 430); gold.addColorStop(0, "#fff0b4"); gold.addColorStop(0.42, "#efc258"); gold.addColorStop(1, "#b9801f");
    for (let i = 0; i < 24; i++) { x.save(); x.rotate((i / 24) * TAU); x.beginPath(); // straight rays and flames, one after the other
      if (i % 2) { x.moveTo(196, -19); x.lineTo(372, 0); x.lineTo(196, 19); } else { x.moveTo(190, -27); x.bezierCurveTo(250, -52, 300, 24, 424, -10); x.bezierCurveTo(330, 56, 262, -6, 190, 27); }
      x.closePath(); x.fillStyle = gold; x.fill(); x.strokeStyle = ink; x.lineWidth = 5; x.stroke(); x.lineWidth = 2; x.globalAlpha = 0.6; for (let q = 0; q < 5; q++) { x.beginPath(); x.moveTo(206 + q * 20, 15 - q * 2.4); x.lineTo(216 + q * 20, 4 - q); x.stroke(); } x.restore(); }
    x.beginPath(); x.arc(0, 0, 186, 0, TAU); x.fillStyle = gold; x.fill(); x.strokeStyle = ink; x.lineWidth = 7; x.stroke(); x.lineWidth = 2.6; x.beginPath(); x.arc(0, 0, 171, 0, TAU); x.stroke();
    const path = (d, w) => { x.lineWidth = w; x.stroke(new Path2D(d)); }; // a calm face
    for (const s of [1, -1]) { x.save(); x.scale(s, 1); path("M26 -44 C44 -66 84 -68 106 -46", 6); path("M34 -14 C50 -32 82 -32 98 -12 C80 0 52 0 34 -14", 4.6); x.beginPath(); x.arc(66, -14, 9, 0, TAU); x.fillStyle = ink; x.fill(); path("M36 4 C52 14 80 14 94 4", 2.4); path("M30 62 C48 58 60 66 66 76", 2.4); path("M112 20 C126 46 118 78 98 100", 2.4); x.restore(); }
    path("M-14 -40 C-12 -6 -20 18 -26 30 C-22 42 -8 40 0 44 C8 40 22 42 26 30", 4.6); path("M-44 78 C-24 66 -8 72 0 76 C8 72 24 66 44 78 C22 82 -22 82 -44 78", 4.4); path("M-32 88 C-14 102 14 102 32 88", 3.4); path("M-20 122 C-8 130 8 130 20 122", 2.4);
    x.save(); x.beginPath(); x.arc(0, 0, 168, 0, TAU); x.clip(); x.globalAlpha = 0.42; x.lineWidth = 2; for (let i = 0; i < 15; i++) { x.beginPath(); x.arc(-34 - i * 5, -30 - i * 4, 186 + i * 7, -0.1, 1.5); x.stroke(); } x.restore(); return c;
  }
  function moonSprite() {
    const [c, x] = sheet(700, 700), ink = "#3b2a10"; x.translate(350, 350); x.rotate(-0.42); x.lineCap = "round"; const shape = () => { x.beginPath(); x.arc(0, 0, 250, 0.62, TAU - 0.62); x.arc(104, 0, 180, TAU - 0.93, 0.93, true); x.closePath(); };
    const g = x.createRadialGradient(-160, -50, 20, -60, 0, 300); g.addColorStop(0, "#fff6d6"); g.addColorStop(0.6, "#e9cf8c"); g.addColorStop(1, "#b48f45"); shape(); x.fillStyle = g; x.fill(); x.strokeStyle = ink; x.lineWidth = 7; x.stroke();
    x.save(); shape(); x.clip(); x.lineWidth = 2.2; x.globalAlpha = 0.6; for (let i = 0; i < 22; i++) { x.beginPath(); x.arc(104 - i * 1.5, 0, 184 + i * 5, Math.PI * 0.62 + i * 0.012, Math.PI * 1.1); x.stroke(); } x.globalAlpha = 0.9; x.lineWidth = 5; x.stroke(new Path2D("M-196 -52 C-180 -66 -156 -66 -142 -54")); x.lineWidth = 4; x.stroke(new Path2D("M-192 -30 C-176 -42 -158 -40 -146 -28 C-160 -20 -178 -20 -192 -30")); x.stroke(new Path2D("M-120 -30 C-112 0 -98 14 -92 24 C-102 34 -112 32 -120 36")); x.stroke(new Path2D("M-104 70 C-124 62 -138 66 -152 76 C-134 84 -120 82 -104 76")); x.restore(); return c;
  }

  const half = (src) => { const list = [src]; while (list.at(-1).width > 24) { const s = list.at(-1), [c, x] = sheet(s.width >> 1, s.height >> 1); x.imageSmoothingQuality = "high"; x.drawImage(s, 0, 0, c.width, c.height); list.push(c); } return list; }, fine = (list, px) => { let i = 0; while (i < list.length - 1 && list[i + 1].width >= px) i++; return list[i]; }; // half sizes, so the hatching doesn't boil from afar
  let look = PAPER_SKY, washes = new Map(), gold, clouds, sun, moon, stars = [], specks = [], drift = [], cracks = [];
  const LIGHTS = [["sun", 1.52, 146, 2500], ["moon", 1.52, -34, 1900]];
  function prepare({ dots, lines, boxes, names }) { // what the stars must leave free
    gold = [0, 1, 2, 3, 4, 5].map((i) => half(starSprite("astro" + i, i * 0.27, i % 3 === 1))); clouds = [0, 1, 2, 3, 4].map((i) => half(cloudSprite("nube" + i))); sun = half(sunSprite()); moon = half(moonSprite());
    const rnd = random("boveda"), step = 345, cell = 400, bins = new Map(), key = (x, y) => Math.floor(x / cell) + "," + Math.floor(y / cell);
    for (const p of [...dots, ...lines]) { const k = key(...p); bins.has(k) ? bins.get(k).push(p) : bins.set(k, [p]); }
    const lone = (x, y, room) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of bins.get(key(x + i * cell, y + j * cell)) ?? []) if (Math.hypot(p[0] - x, p[1] - y) < room) return false; return !boxes.some(([a, b, w, h]) => x > a - 150 && x < a + w + 150 && y > b - 230 && y < b + h + 290) && !LIGHTS.some(([, f, deg, size]) => { const p = ring((deg / 180) * Math.PI, f); return Math.hypot(p[0] - x, p[1] - y) < size * 0.55; }); };
    for (let r = -Math.ceil(HY / step / 0.87); r * step * 0.87 < HY; r++) for (let q = -Math.ceil(HX / step); q * step < HX; q++) {
      const x = O[0] + (q + (r & 1) / 2) * step + (rnd() - 0.5) * 60, y = O[1] + r * step * 0.87 + (rnd() - 0.5) * 60, t = at(x, y), k = rnd(), s = rnd();
      const r1 = rho(x, y), turn = (((Math.atan2(-(y - O[1]) / RY, (x - O[0]) / RX) / TAU) * 20 + 40) % 1) - 0.5, gilded = Math.abs(r1 - 1.3) < 0.035 || (r1 > 1.3 && Math.abs(turn) * r1 * 2000 < 170); if (gilded) continue;
      const rim = Math.max(0, Math.min(1, (0.97 - Math.max(Math.abs(x - O[0]) / HX, Math.abs(y - O[1]) / HY)) / 0.36)); // the sky empties before its sheet ends
      if (t > 0.72 && lone(x, y, 135)) { if (s * 0.8 < rim) stars.push([x, y, 88 + s * 52, Math.floor(k * 6), (0.62 + 0.36 * t * (0.6 + 0.4 * s)) * Math.min(1, rim * 1.5)]); } else if (t > 0.03 && t <= 0.72 && lone(x, y, 105)) specks.push([x, y, 20 + s * 16, k * TAU]);
    }
    for (let i = 0; i < 46; i++) { const a = (i / 46) * TAU + (rnd() - 0.5) * 0.09, p = ring(a, 0.62 + rnd() * 0.13), size = 720 + rnd() * rnd() * 1150; if (names.some((n) => Math.abs(n[0] - p[0]) < size * 0.5 + 130 && Math.abs(n[1] - p[1]) < size * 0.23 + 130)) continue; drift.push([p[0], p[1], size, i % 5, rnd() < 0.5]); }
    for (let i = 0; i < 26; i++) { let a = rnd() * TAU, [x, y] = ring(rnd() * TAU, 0.86 + rnd() * 0.9); const p = new Path2D(); p.moveTo(x, y); for (let j = 0, n = 10 + rnd() * 22; j < n; j++) { a += (rnd() - 0.5) * 0.9; x += Math.cos(a) * 70; y += Math.sin(a) * 70; p.lineTo(x, y); } cracks.push(p); }
  }

  const wear = (dark) => { look = dark ? BLACK_SKY : PAPER_SKY; }; // the sheet in use
  const washed = () => { if (!washes.has(look)) washes.set(look, wash(look)); return washes.get(look); };
  function paint(ctx, k, [x0, y0, x1, y1]) {
    const far = Math.max(rho(x0, y0), rho(x1, y0), rho(x0, y1), rho(x1, y1)); if (far < FROM - 0.1) return; const on = (x, y, m) => x > x0 - m && x < x1 + m && y > y0 - m && y < y1 + m;
    ctx.globalCompositeOperation = look.mix; const m = ctx.getTransform(), sx = (v) => (Math.round(v * m.a + m.e) - m.e) / m.a, sy = (v) => (Math.round(v * m.d + m.f) - m.f) / m.d, edge = [sx(O[0] - HX), sy(O[1] - HY), sx(O[0] + HX), sy(O[1] + HY)]; // on whole pixels, or the seam shows
    ctx.drawImage(washed(), edge[0], edge[1], edge[2] - edge[0], edge[3] - edge[1]);
    ctx.fillStyle = `rgb(${look.deep})`; const [a, b, c, d] = edge, s = 12 / k; if (x0 < a) ctx.fillRect(x0 - s, y0 - s, a - x0 + s, y1 - y0 + 2 * s); if (x1 > c) ctx.fillRect(c, y0 - s, x1 - c + s, y1 - y0 + 2 * s); if (y0 < b) ctx.fillRect(a, y0 - s, c - a, b - y0 + s); if (y1 > d) ctx.fillRect(a, d, c - a, y1 - d + s);
    ctx.globalCompositeOperation = "source-over";
    // plaster: hairline cracks, dark with a light edge
    if (k > 0.05) { ctx.lineWidth = Math.max(2.4, 0.7 / k); ctx.strokeStyle = "rgba(8,16,44,.5)"; for (const p of cracks) ctx.stroke(p); ctx.save(); ctx.translate(3, 3); ctx.lineWidth = Math.max(1.4, 0.5 / k); ctx.strokeStyle = "rgba(200,208,226,.22)"; for (const p of cracks) ctx.stroke(p); ctx.restore(); }
    // the ribs of the dome beyond the ascensions, and the gilded band they rest on
    ctx.lineCap = "butt"; for (const [w, col] of [[104, "rgba(20,14,6,.5)"], [84, "#a57a2c"], [58, "#cfa650"], [10, "#f0d58c"]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i < 20; i++) { const t = ((i + 0.5) / 20) * TAU; ctx.moveTo(...ring(t, 1.315)); ctx.lineTo(...ring(t, 2.6)); } ctx.stroke(); }
    for (const [f, w, col] of [[1.3, 150, "rgba(20,14,6,.45)"], [1.3, 124, "#a57a2c"], [1.3, 96, "#caa04a"], [1.288, 9, "#f3dc9c"], [1.312, 9, "#6d4a12"]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(w, 0.6 / k); ctx.beginPath(); ctx.ellipse(O[0], O[1], RX * f, RY * f, 0, 0, TAU); ctx.stroke(); }
    if (k > 0.035) { ctx.strokeStyle = "rgba(74,44,8,.75)"; ctx.lineWidth = Math.max(5, 0.7 / k); ctx.beginPath(); for (let i = 0; i < 360; i += k < 0.09 ? 5 : 1) { const t = (i / 360) * TAU; ctx.moveTo(...ring(t, 1.294)); ctx.lineTo(...ring(t, i % 10 ? 1.303 : 1.311)); } ctx.stroke(); }
    // first ink stars on the paper, then gold ones on the blue
    ctx.strokeStyle = look.speck; ctx.lineWidth = Math.max(3.2, 0.7 / k); if (k > 0.05) { ctx.beginPath(); for (const [x, y, r, t] of specks) if (on(x, y, 40)) for (let i = 0; i < 3; i++) { const u = t + (i / 3) * Math.PI, c = Math.cos(u) * r, d = Math.sin(u) * r; ctx.moveTo(x - c, y - d); ctx.lineTo(x + c, y + d); } ctx.stroke(); }
    for (const [x, y, r, i, al] of stars) if (on(x, y, r)) { const s = Math.max(r, 3 / k); ctx.globalAlpha = al; ctx.drawImage(fine(gold[i], s * 2 * k * 1.3), x - s, y - s, s * 2, s * 2); }
    for (const [x, y, w, i, flip] of drift) if (on(x, y, w)) { const h = w * 0.467; ctx.globalAlpha = k > 0.9 ? 0.4 : 0.62; ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); ctx.drawImage(fine(clouds[i], w * k), -w / 2, -h / 2, w, h); ctx.restore(); }
    ctx.globalAlpha = 1; for (const [what, f, deg, size] of LIGHTS) { const [x, y] = ring((deg / 180) * Math.PI, f); if (on(x, y, size)) ctx.drawImage(fine(what === "sun" ? sun : moon, size * k), x - size / 2, y - size / 2, size, size); }
  }
  return { night, prepare, wear, paint };
};
