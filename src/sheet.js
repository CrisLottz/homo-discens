// The old sheet the plate is drawn on, in world coordinates: age (stains, foxing, folds, burnt edges) and the
// construction drawing behind the body (Vitruvius's circle and square, a wind rose, a graduated frame, a solid and
// two notes in mirror writing). The fine grain of the paper is a separate tile: tools/paper.py.
const SHEET = { x: -40, y: -40, w: 3920, h: 1980 };

function drawSheet(ctx) {
  let a = 1543;
  const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const between = (p, q) => p + rnd() * (q - p), TAU = Math.PI * 2;
  const { x: X, y: Y, w: W, h: H } = SHEET;
  const sepia = (alpha) => `rgba(74,42,16,${alpha})`;
  const line = (pts, alpha, width = 1.6) => { ctx.strokeStyle = sepia(alpha); ctx.lineWidth = width; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  const ring = (x, y, r, alpha, width = 1.6, from = 0, to = TAU) => { ctx.strokeStyle = sepia(alpha); ctx.lineWidth = width; ctx.beginPath(); ctx.arc(x, y, r, from, to); ctx.stroke(); };
  const blot = (x, y, r, color, alpha) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${color},${alpha})`); g.addColorStop(0.5, `rgba(${color},${alpha * 0.55})`); g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  // ---- age
  for (let i = 0; i < 60; i++) blot(X + rnd() * W, Y + rnd() * H, between(220, 620), rnd() < 0.5 ? "138,90,36" : "255,240,204", between(0.03, 0.1));
  for (let i = 0; i < 230; i++) { // the edges, handled and burnt for centuries
    const t = rnd() * 2 * (W + H), [x, y] = t < W ? [X + t, Y] : t < W + H ? [X + W, Y + t - W] : t < 2 * W + H ? [X + t - W - H, Y + H] : [X, Y + t - 2 * W - H];
    blot(x, y, between(60, 250), "88,48,14", between(0.06, 0.17));
  }
  for (const [cx, cy, r] of [[3560, 120, 330], [420, 1830, 400], [2560, 1900, 260]]) { // damp marks: pale inside, dark at the tide line
    const wob = [between(0, 6), between(0, 6), between(0, 6)], pts = [];
    for (let t = 0; t <= TAU + 0.01; t += TAU / 160) { const d = r * (1 + 0.07 * Math.sin(3 * t + wob[0]) + 0.045 * Math.sin(7 * t + wob[1]) + 0.018 * Math.sin(17 * t + wob[2])); pts.push([cx + d * Math.cos(t), cy + d * Math.sin(t)]); }
    for (const [w, al] of [[26, 0.035], [12, 0.05], [3.5, 0.11]]) { ctx.strokeStyle = `rgba(112,66,22,${al})`; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  }
  for (let i = 0; i < 26; i++) { // foxing comes in groups
    const cx = X + rnd() * W, cy = Y + rnd() * H;
    for (let j = 0; j < 9; j++) blot(cx + between(-130, 130), cy + between(-110, 110), between(3, 13), "120,60,18", between(0.12, 0.34));
  }
  const fold = (x, y, w, h, dx, dy) => { // one side in shadow, the other catching the light
    for (const [s, color, al] of [[-1, "84,50,18", 0.13], [1, "255,243,212", 0.13]]) {
      const g = ctx.createLinearGradient(x, y, x + dx * 46 * s, y + dy * 46 * s); g.addColorStop(0, `rgba(${color},${al})`); g.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = g; ctx.fillRect(dx ? (s < 0 ? x - 46 : x) : x, dy ? (s < 0 ? y - 46 : y) : y, dx ? 46 : w, dy ? 46 : h);
    }
  };
  for (const x of [X + W / 4, X + W / 2, X + (W * 3) / 4]) fold(x, Y, 0, H, 1, 0);
  fold(X, Y + H / 2, W, 0, 0, 1);

  // ---- frame of a chart, graduated like degrees
  const frame = (d, alpha, width) => { ctx.strokeStyle = sepia(alpha); ctx.lineWidth = width; ctx.strokeRect(X + d, Y + d, W - 2 * d, H - 2 * d); };
  frame(12, 0.62, 3); frame(26, 0.55, 1.5); frame(34, 0.4, 1);
  ctx.fillStyle = sepia(0.55);
  const step = 49;
  for (let i = 0; i * step < W - 52; i += 2) for (const y of [Y + 12, Y + H - 26]) ctx.fillRect(X + 26 + i * step, y, Math.min(step, W - 52 - i * step), 14);
  for (let i = 0; i * step < H - 52; i += 2) for (const x of [X + 12, X + W - 26]) ctx.fillRect(x, Y + 26 + i * step, 14, Math.min(step, H - 52 - i * step));
  ctx.save(); ctx.beginPath(); ctx.rect(X + 34, Y + 34, W - 68, H - 68); ctx.clip();

  // ---- Vitruvius: the circle has its centre in the navel and touches the soles; the square is as wide as the body is tall
  const nx = 1918, ny = 738, sole = 1837, crown = 72, tall = sole - crown, half = tall / 2;
  ring(nx, ny, sole - ny, 0.42, 2.6); ring(nx, ny, sole - ny + 9, 0.2, 1.2);
  line([[nx - half, crown], [nx + half, crown], [nx + half, sole], [nx - half, sole], [nx - half, crown]], 0.42, 2.6);
  line([[nx - half, crown], [nx + half, sole]], 0.1); line([[nx + half, crown], [nx - half, sole]], 0.1);
  line([[nx, Y], [nx, Y + H]], 0.2); line([[nx - half, ny], [nx + half, ny]], 0.16);
  for (let i = 0; i <= 8; i++) { // the body is eight heads tall
    const y = crown + (tall * i) / 8, long = i % 4 ? 330 : 470;
    ctx.setLineDash([3, 9]); line([[nx - long, y], [nx + long, y]], 0.32, 1.8); ctx.setLineDash([]);
    for (const s of [-1, 1]) { line([[nx + s * half - 13, y], [nx + s * half + 13, y]], 0.45, 2); line([[nx + s * long, y - 9], [nx + s * long, y + 9]], 0.4, 1.8); }
  }
  for (let i = 1; i < 64; i++) if (i % 8) for (const s of [-1, 1]) line([[nx + s * half, crown + (tall * i) / 64], [nx + s * (half + (i % 4 ? 7 : 12)), crown + (tall * i) / 64]], 0.34, 1.4);
  for (const s of [-1, 1]) { ring(nx + s * 215, 385, 640, 0.17, 1.5, s < 0 ? 1.7 : 0.35, s < 0 ? 2.8 : 1.45); ring(nx, 190, 430, 0.13, 1.4, s < 0 ? 2.2 : 0.25, s < 0 ? 2.9 : 0.95); } // compass sweeps

  // ---- wind rose, and its lines across the sheet
  const cx = 236, cy = 1712, R = 128, spoke = (i, n) => (i / n) * TAU - Math.PI / 2;
  for (let i = 0; i < 32; i++) { const t = spoke(i, 32), c = Math.cos(t), s = Math.sin(t); line([[cx + c * (R + 26), cy + s * (R + 26)], [cx + c * 4600, cy + s * 4600]], i % 4 ? 0.075 : 0.15, 1.3); }
  for (const [r, al, w] of [[R + 20, 0.6, 2.4], [R + 12, 0.45, 1.2], [R * 0.66, 0.35, 1.2], [R * 0.3, 0.5, 1.4]]) ring(cx, cy, r, al, w);
  for (let i = 0; i < 64; i++) { const t = spoke(i, 64), c = Math.cos(t), s = Math.sin(t), r = R + (i % 2 ? 15 : 12); line([[cx + c * r, cy + s * r], [cx + c * (R + 20), cy + s * (R + 20)]], 0.5, 1.2); }
  for (const [n, shift, long, wide] of [[8, 0.5, 0.62, 0.17], [4, 0.5, 0.82, 0.21], [4, 0, 1.06, 0.24]]) for (let i = 0; i < n; i++) { // each point has a light and a dark half
    const t = spoke(i + shift, n), tip = [cx + Math.cos(t) * R * long, cy + Math.sin(t) * R * long];
    for (const s of [-1, 1]) {
      const u = t + (s * Math.PI) / (n === 8 ? 16 : 4), side = [cx + Math.cos(u) * R * wide, cy + Math.sin(u) * R * wide];
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...side); ctx.lineTo(...tip); ctx.closePath();
      ctx.fillStyle = s > 0 ? "rgba(66,36,14,.78)" : "rgba(238,219,176,.95)"; ctx.fill(); ctx.strokeStyle = sepia(0.7); ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  ctx.fillStyle = sepia(0.8); ctx.font = "34px 'IM Fell English'"; ctx.textAlign = "center"; ctx.fillText("N", cx, cy - R - 32);

  // ---- a dodecahedron drawn as open bars, like the solids Leonardo made for Pacioli
  const g = (1 + Math.sqrt(5)) / 2, corners = [];
  for (const i of [-1, 1]) for (const j of [-1, 1]) { for (const k of [-1, 1]) corners.push([i, j, k]); corners.push([0, i / g, j * g], [i / g, j * g, 0], [i * g, 0, j / g]); }
  const turn = ([x, y, z]) => { const [p, q] = [0.52, 0.36], x1 = x * Math.cos(p) + z * Math.sin(p), z1 = z * Math.cos(p) - x * Math.sin(p), y1 = y * Math.cos(q) - z1 * Math.sin(q), z2 = z1 * Math.cos(q) + y * Math.sin(q), f = 1 / (1 - z2 * 0.09); return [600 + x1 * 68 * f, 1738 + y1 * 68 * f, z2]; };
  const seen = corners.map(turn), edges = [];
  for (let i = 0; i < 20; i++) for (let j = i + 1; j < 20; j++) if (Math.abs(Math.hypot(...corners[i].map((v, k) => v - corners[j][k])) - 2 / g) < 0.01) edges.push([seen[i], seen[j]]);
  edges.sort((p, q) => p[0][2] + p[1][2] - q[0][2] - q[1][2]);
  for (const [p, q] of edges) {
    const front = p[2] + q[2] > 0; ctx.lineCap = "round";
    line([p, q], front ? 0.85 : 0.42, front ? 12 : 8); ctx.strokeStyle = front ? "#e6d2a4" : "#d9c190"; ctx.lineWidth = front ? 8.5 : 5.5; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    if (front) line([[p[0] + 1.5, p[1] + 2.5], [q[0] + 1.5, q[1] + 2.5]], 0.4, 1.6);
  }
  ctx.lineCap = "butt";

  // ---- notes in mirror writing: hold them up to a mirror to read them
  const note = (x, y, size, rows) => { ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); ctx.rotate(0.012); ctx.textAlign = "left"; ctx.font = `${size}px Meddon`; ctx.fillStyle = sepia(0.72); rows.forEach((t, i) => ctx.fillText(t, i % 2 ? 5 : 0, i * size * 1.75)); ctx.restore(); };
  note(412, 1400, 24, ["Todos nacemos iguales,", "lo que aprendes", "se dibuja en ti."]);
  note(3812, 1634, 25, ["Ninguna habilidad", "crece sola."]);
  ctx.restore();
}
